import { useState, useEffect } from 'react';
import { getStoredTrainers, setStoredTrainers } from '../utils/storage';
import Modal from '../components/admin/Modal';

function Trainers() {
  const [trainers, setTrainers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTrainer, setEditingTrainer] = useState(null);
  const [formData, setFormData] = useState({ name: '', specialty: '', experience: '', description: '', image: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    setTrainers(getStoredTrainers());
  }, []);

  const openAddModal = () => {
    setEditingTrainer(null);
    setFormData({ name: '', specialty: '', experience: '', description: '', image: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (trainer) => {
    setEditingTrainer(trainer);
    setFormData(trainer);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this trainer?')) {
      const updated = trainers.filter(t => t.id !== id);
      setTrainers(updated);
      setStoredTrainers(updated);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    let updated;
    if (editingTrainer) {
      updated = trainers.map(t => t.id === editingTrainer.id ? { ...formData, id: t.id } : t);
    } else {
      updated = [...trainers, { ...formData, id: Date.now() }];
    }
    setTrainers(updated);
    setStoredTrainers(updated);
    setIsModalOpen(false);
    setMessage(editingTrainer ? 'Trainer updated successfully.' : 'Trainer added successfully.');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1>Manage Trainers</h1>
        <button className="btn btn-primary btn-small" onClick={openAddModal}>+ Add Trainer</button>
      </div>

      {message && <div className="success-message" style={{ marginBottom: '20px' }}>{message}</div>}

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
            {trainers.map(trainer => (
              <tr key={trainer.id}>
                <td>{trainer.name}</td>
                <td>{trainer.specialty}</td>
                <td>{trainer.experience}</td>
                <td>
                  <button className="btn-action edit" onClick={() => openEditModal(trainer)}>Edit</button>
                  <button className="btn-action delete" onClick={() => handleDelete(trainer.id)}>Delete</button>
                </td>
              </tr>
            ))}
            {trainers.length === 0 && (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center' }}>No trainers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingTrainer ? 'Edit Trainer' : 'Add Trainer'}>
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label>Name</label>
            <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Specialty</label>
            <input type="text" value={formData.specialty} onChange={(e) => setFormData({...formData, specialty: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Experience</label>
            <input type="text" value={formData.experience} onChange={(e) => setFormData({...formData, experience: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
          </div>
          <div className="form-group">
            <label>Image URL</label>
            <input type="text" value={formData.image} onChange={(e) => setFormData({...formData, image: e.target.value})} required />
          </div>
          <button type="submit" className="btn btn-primary">{editingTrainer ? 'Save Changes' : 'Add Trainer'}</button>
        </form>
      </Modal>
    </div>
  );
}

export default Trainers;
