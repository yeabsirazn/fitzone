
import { useState } from 'react';
import { useEffect } from 'react';
import { messageService, settingsService } from '../services/dataService';

// Starting (empty) values for the form
const emptyForm = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

function Contact() {
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [settings, setSettings] = useState({
    gymName: 'FitZone',
    phone: '',
    email: '',
    address: '',
    hours: '',
  });

  useEffect(() => {
    let active = true;
    settingsService.get()
      .then((payload) => active && setSettings(payload.data))
      .catch(() => {});
    return () => { active = false; };
  }, []);

  // Runs every time the user types in any input
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({ ...current, [name]: value }));
    setSubmitted(false);
    setSubmitError('');

    // Clear the corresponding validation error while typing
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: '' }));
    }
  };

  // Check required fields and return an object with error messages
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please enter your name.';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Please enter your email.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address.';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Please write a message.';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const newErrors = validate();
    setErrors(newErrors);
    setSubmitError('');

    // If there are no errors, save the message and clear the form
    if (Object.keys(newErrors).length === 0) {
      setSubmitting(true);
      try {
        await messageService.submit({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          message: formData.message.trim(),
        });
        setSubmitted(true);
        setFormData({ ...emptyForm });
        setErrors({});
      } catch (submitError) {
        setSubmitError(submitError.message || 'Unable to save your message.');
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <>
      <section className="page-header">
        <div className="container">
          <p className="eyebrow">Get In Touch</p>
          <h1>Contact Us</h1>
          <p>
            Have a question? Send us a message and we will get back to you soon.
          </p>
        </div>
      </section>

      <section className="section section-light">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2>Visit or Call Us</h2>
            <p>
              Our team is happy to help you choose a program or plan.
            </p>

            <ul>
              <li>
                <span aria-hidden="true">📍</span> {settings.address}
              </li>
              <li>
                <span aria-hidden="true">📞</span>{' '}
                <a href={`tel:${settings.phone}`}>{settings.phone}</a>
              </li>
              <li>
                <span aria-hidden="true">✉️</span>{' '}
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </li>
              <li>
                <span aria-hidden="true">🕒</span> {settings.hours}
              </li>
            </ul>
          </div>

          <form
            className="card contact-form"
            onSubmit={handleSubmit}
            noValidate
          >
            <h2>Send a Message</h2>

            {submitted && (
              <p className="success-message" role="status">
                Thank you! Your message has been received.
              </p>
            )}
            {submitError && (
              <p className="error" role="alert">{submitError}</p>
            )}

            <div className="form-group">
              <label htmlFor="name">Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                value={formData.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="error">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email && (
                <p id="email-error" className="error">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="phone">Phone</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message *</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message ? 'message-error' : undefined
                }
              />
              {errors.message && (
                <p id="message-error" className="error">
                  {errors.message}
                </p>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
              {submitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </>
  );
}

export default Contact;
