import { useState } from 'react';
import { motion } from 'framer-motion';
import { sendContact } from '../utils/api.js';
import { validateContact } from '../utils/validation.js';

const Contact = ({ contact }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContact(formData);
    if (Object.keys(validationErrors).length) {
      setErrors(validationErrors);
      setStatus(null);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await sendContact(formData);
      setStatus({ type: 'success', message: response.message });
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error.response?.data?.error || 'Unable to send. Try again later.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <h2>Contact</h2>
      <div className="section-content grid-2" style={{ marginTop: '2rem', alignItems: 'start' }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="card"
        >
          <h3>Get in touch</h3>
          <p className="small-text" style={{ marginTop: '1rem' }}>
            Email: <strong>{contact.email}</strong>
          </p>
          <p className="small-text">Phone: <strong>{contact.phone}</strong></p>
          <p className="small-text">Location: <strong>{contact.location}</strong></p>
        </motion.div>

        <motion.form
          className="card"
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {status && (
            <div style={{ marginBottom: '1rem', color: status.type === 'success' ? '#22c55e' : '#f43f5e' }}>
              {status.message}
            </div>
          )}
          <label className="small-text" htmlFor="name">Name</label>
          <input className="input" id="name" name="name" value={formData.name} onChange={handleChange} placeholder="Your name" />
          {errors.name && <p className="small-text" style={{ color: '#f43f5e' }}>{errors.name}</p>}

          <label className="small-text" htmlFor="email" style={{ marginTop: '1rem' }}>Email</label>
          <input className="input" id="email" name="email" value={formData.email} onChange={handleChange} placeholder="Your email" />
          {errors.email && <p className="small-text" style={{ color: '#f43f5e' }}>{errors.email}</p>}

          <label className="small-text" htmlFor="message" style={{ marginTop: '1rem' }}>Message</label>
          <textarea className="textarea" id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Tell me about your project" />
          {errors.message && <p className="small-text" style={{ color: '#f43f5e' }}>{errors.message}</p>}

          <button type="submit" className="button" disabled={isSubmitting} style={{ marginTop: '1.5rem' }}>
            {isSubmitting ? 'Sending...' : 'Send Message'}
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
