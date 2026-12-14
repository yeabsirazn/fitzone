
import { useState } from 'react';
import { getStoredPrograms, setStoredPrograms } from '../utils/storage';
import Modal from '../components/admin/Modal';

function Programs() {
  const [programs, setPrograms] = useState(() => getStoredPrograms());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProgram, setEditingProgram] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    duration: '',
    level: '',
    image: '',
  });
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const openAddModal = () => {
    setEditingProgram(null);
    setFormData({
      name: '',
      category: '',
      description: '',
      duration: '',
      level: '',
      image: '',
    });
    setIsModalOpen(true);
  };

  const openEditModal = (program) => {
    setEditingProgram(program);
    setFormData({ ...program });
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this program?')) {
      const updated = programs.filter((program) => program.id !== id);
      if (!setStoredPrograms(updated)) {
        setMessage('Unable to save changes. Check browser storage permissions.');
        return;
      }
      setPrograms(updated);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = {
      ...formData,
      name: formData.name.trim(),
      category: formData.category.trim(),
      description: formData.description.trim(),
      duration: formData.duration.trim(),
      level: formData.level.trim(),
      image: formData.image.trim(),
    };
    const nextErrors = {};
    ['name', 'category', 'description', 'duration', 'level'].forEach((key) => {
      if (!trimmed[key]) nextErrors[key] = 'This field is required.';
    });
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    let updated;

    if (editingProgram) {
      updated = programs.map((program) =>
        program.id === editingProgram.id
          ? { ...trimmed, id: program.id }
          : program
      );
    } else {
      updated = [...programs, { ...trimmed, id: crypto.randomUUID() }];
    }

    setPrograms(updated);
    setStoredPrograms(updated);
    setIsModalOpen(false);

    setMessage(
      editingProgram
        ? 'Program updated successfully.'
        : 'Program added successfully.'
    );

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
        <h1>Manage Programs</h1>
        <button
          className="btn btn-primary btn-small"
          onClick={openAddModal}
        >
          + Add Program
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
              <th>Category</th>
              <th>Duration</th>
              <th>Level</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {programs.map((program) => (
              <tr key={program.id}>
                <td>{program.name}</td>
                <td>{program.category}</td>
                <td>{program.duration}</td>
                <td>{program.level}</td>
                <td>
                  <button
                    className="btn-action edit"
                    onClick={() => openEditModal(program)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn-action delete"
                    onClick={() => handleDelete(program.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {programs.length === 0 && (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center' }}>
                  No programs found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProgram ? 'Edit Program' : 'Add Program'}
      >
        <form onSubmit={handleSubmit} className="admin-form">
          {Object.keys(errors).length > 0 && (
            <p className="error" role="alert">Please correct the highlighted required fields.</p>
          )}
          <div className="form-group">
            <label>Program Name</label>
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
            <label>Category</label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              required
            >
              <option value="">Select Category</option>
              <option value="Strength">Strength</option>
              <option value="Cardio">Cardio</option>
              <option value="Flexibility">Flexibility</option>
              <option value="Weight Loss">Weight Loss</option>
            </select>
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
            <label>Duration</label>
            <input
              type="text"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Difficulty Level</label>
            <input
              type="text"
              value={formData.level}
              onChange={(e) =>
                setFormData({ ...formData, level: e.target.value })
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
            {editingProgram ? 'Save Changes' : 'Add Program'}
          </button>
        </form>
      </Modal>
    </div>
  );
}

export default Programs;
