import { useState, useEffect } from 'react';
import { getStoredSettings, setStoredSettings } from '../utils/storage';

function Settings() {
  const [settings, setSettings] = useState({
    gymName: '',
    phone: '',
    email: '',
    address: '',
    hours: ''
  });
  const [message, setMessage] = useState('');

  useEffect(() => {
    setSettings(getStoredSettings());
  }, []);

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStoredSettings(settings);
    setMessage('Settings saved successfully.');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Site Settings</h1>
      
      {message && <div className="success-message" style={{ marginBottom: '20px' }}>{message}</div>}

      <div className="card" style={{ padding: '30px', maxWidth: '600px' }}>
        <form onSubmit={handleSubmit} className="admin-form">
          <div className="form-group">
            <label>Gym Name</label>
            <input type="text" name="gymName" value={settings.gymName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" name="phone" value={settings.phone} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" name="email" value={settings.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Address</label>
            <input type="text" name="address" value={settings.address} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Opening Hours</label>
            <input type="text" name="hours" value={settings.hours} onChange={handleChange} required />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '10px' }}>Save Settings</button>
        </form>
      </div>
    </div>
  );
}

export default Settings;
