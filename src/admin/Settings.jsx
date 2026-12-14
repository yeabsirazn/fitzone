
import { useState } from 'react';
import { useEffect } from 'react';
import { settingsService } from '../services/dataService';

function Settings() {
  const [settings, setSettings] = useState({
    gymName: '', phone: '', email: '', address: '', hours: '',
  });
  useEffect(() => {
    let active = true;
    settingsService.get()
      .then((payload) => active && setSettings(payload.data))
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setSettings({ ...settings, [e.target.name]: e.target.value });
    setErrors((current) => ({ ...current, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = Object.fromEntries(
      Object.entries(settings).map(([key, value]) => [key, String(value).trim()])
    );
    const nextErrors = {};
    ['gymName', 'phone', 'email', 'address', 'hours'].forEach((key) => {
      if (!trimmed[key]) nextErrors[key] = 'This field is required.';
    });
    if (trimmed.email && !/^\S+@\S+\.\S+$/.test(trimmed.email)) {
      nextErrors.email = 'Enter a valid email address.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    try {
      const payload = await settingsService.update(trimmed);
      setSettings(payload.data);
      setMessage('Settings saved successfully.');
    } catch (settingsError) {
      setMessage(settingsError.message || 'Unable to save settings.');
    }

    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div>
      <h1 style={{ marginBottom: '20px' }}>Site Settings</h1>

      {message && (
        <div className="success-message" style={{ marginBottom: '20px' }}>
          {message}
        </div>
      )}

      <div className="card" style={{ padding: '30px', maxWidth: '600px' }}>
        <form onSubmit={handleSubmit} className="admin-form">
          {Object.keys(errors).length > 0 && (
            <p className="error" role="alert">Please correct the highlighted fields.</p>
          )}
          <div className="form-group">
            <label htmlFor="gymName">Gym Name</label>
            <input
              type="text"
              id="gymName"
              name="gymName"
              value={settings.gymName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number</label>
            <input
              type="text"
              id="phone"
              name="phone"
              value={settings.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <input
              type="text"
              id="address"
              name="address"
              value={settings.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="hours">Opening Hours</label>
            <input
              type="text"
              id="hours"
              name="hours"
              value={settings.hours}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ marginTop: '10px' }}
          >
            Save Settings
          </button>
        </form>
      </div>
    </div>
  );
}

export default Settings;
