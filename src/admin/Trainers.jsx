
import { useEffect, useState } from 'react';
import { trainerService } from '../services/dataService';
import Modal from '../components/admin/Modal';

function Trainers() {
  const [trainers, setTrainers] = useState([]);
  useEffect(() => {
    let active = true;
    trainerService.list()
      .then((payload) => active && setTrainers(payload.data.map((item) => ({ ...item, name: item.fullName, description: item.description }))))
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    specialty: '',
    experience: '',
    description: '',
    image: '',
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const openAddModal = () => {
    setEditingTrainer(null);
    setFormData({
      name: '',
      specialty: '',
      experience: '',
      description: '',
      image: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (trainer) => {
    setEditingTrainer(trainer);
    setFormData({ ...trainer });
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this trainer?')) {
      try {
        await trainerService.archive(id);
        setTrainers((current) => current.filter((trainer) => trainer.id !== id));
      } catch (error) { setMessage(error.message); }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = {
      ...formData,
      name: formData.name.trim(),
      specialty: formData.specialty.trim(),
      experience: formData.experience.trim(),
      description: formData.description.trim(),
      image: formData.image.trim(),
    };
    const nextErrors = {};
    ['name', 'specialty', 'experience', 'description'].forEach((key) => {
      if (!trimmed[key]) nextErrors[key] = 'This field is required.';
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const body = {
      fullName: trimmed.name,
      specialty: trimmed.specialty,
      experience: trimmed.experience,
      description: trimmed.description,
      image: trimmed.image,
    };
    try {
      let payload;
      if (editingTrainer) {
        payload = await trainerService.update(editingTrainer.id, body);
        setTrainers((current) => current.map((trainer) => trainer.id === editingTrainer.id
          ? { ...payload.data, name: payload.data.fullName, description: payload.data.description }
          : trainer));
      } else {
        payload = await trainerService.create(body);
        setTrainers((current) => [{ ...payload.data, name: payload.data.fullName }, ...current]);
      }
      setIsModalOpen(false);
      setMessage(editingTrainer ? 'Trainer updated successfully.' : 'Trainer added successfully.');
    } catch (error) {
      setMessage(error.message);
    }

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <h1>Manage Trainers</h1>
        <button
          className="btn btn-primary btn-small"
          onClick={openAddModal}
        >
          + Add Trainer
        </button>
      </div>

      {message && (
        <div className="success-message" style={{ marginBottom: '20px' }}>
          {message}
        </div>
      )}

      <div className="card admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialty</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {trainers.map((trainer) => (
              <tr key={trainer.id}>
                <td>{trainer.name}</td>
                <td>{trainer.specialty}</td>
                <td>{trainer.experience}</td>
                <td>
                  <button
                    className="btn-action edit"
                    onClick={() => openEditModal(trainer)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(trainer.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {trainers.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>
                  No trainers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingTrainer ? 'Edit Trainer' : 'Add Trainer'}
      >
        <form onSubmit={handleSubmit} className="admin-form">
          {Object.keys(errors).length > 0 && (
            <p className="error" role="alert">Please correct the highlighted required fields.</p>
          )}
          <div className="form-group">
            <label>Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Specialty</label>
            <input
              type="text"
              value={formData.specialty}
              onChange={(e) =>
                setFormData({ ...formData, specialty: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Experience</label>
            <input
              type="text"
              value={formData.experience}
              onChange={(e) =>
                setFormData({ ...formData, experience: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Description</label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Image URL</label>
            <input
              type="text"
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              required
            />
          </div>

          <button type="submit" className="btn btn-primary">
            {editingTrainer ? 'Save Changes' : 'Add Trainer'}
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default Trainers;
