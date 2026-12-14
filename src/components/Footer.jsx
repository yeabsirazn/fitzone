
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { settingsService } from '../services/dataService';

function Footer() {
  const [settings, setSettings] = useState({
    gymName: 'FitZone', phone: '', email: '', address: '', hours: '',
  });
  useEffect(() => {
    let active = true;
    settingsService.get()
      .then((payload) => active && setSettings(payload.data))
      .catch(() => {});
    return () => { active = false; };
  }, []);
  const gymName = String(settings.gymName || 'FitZone');
  const splitAt = gymName.length > 3 ? 3 : gymName.length;

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo">
            {gymName.substring(0, splitAt)}
            <span>{gymName.substring(splitAt)}</span>
          </Link>

          <p className="footer-text">
            A modern fitness center helping you build a stronger body, a healthier mind and a
            better lifestyle.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul className="footer-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/programs">Programs</Link></li>
            <li><Link to="/trainers">Trainers</Link></li>
            <li><Link to="/pricing">Pricing</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3>Contact</h3>
          <ul className="footer-list">
            <li>📍 {settings.address}</li>
            <li>
              📞 <a href={`tel:${settings.phone}`}>{settings.phone}</a>
            </li>
            <li>
              ✉️ <a href={`mailto:${settings.email}`}>{settings.email}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3>Opening Hours</h3>
          <ul className="footer-list">
            <li>{settings.hours}</li>
          </ul>
        </div>
      </div>

      <p className="copyright">
        © 2026 {gymName}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
