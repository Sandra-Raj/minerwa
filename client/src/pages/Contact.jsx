import React, { useState } from 'react';
import axios from 'axios';
import '../styles/Contact.css';
import Map from '../components/Map';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  const [emailValid, setEmailValid] = useState(true); // <-- track email validity

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(null);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));

    if (name === 'email') {
        setEmailValid(emailRegex.test(value));
    }

    // Clear any feedback messages while typing
    setSuccess(null);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
        alert('Please enter a valid email address.');
        return;
    }
    try {
        const response = await axios.post('http://localhost:5000/api/contact', formData);
        setSuccess('Message sent successfully!');
        setTimeout(() => setSuccess(null), 6000);
        setFormData({ name: '', email: '', company: '', message: '' });
    } catch (err) {
        setError(err.response?.data?.error || 'Failed to send message.');
        setTimeout(() => setError(null), 6000);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="contact-form-container">
      <h2>Contact Us</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
        <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} className={emailValid ? '' : 'invalid-input'} />
        {!emailValid && (
          <span className="error-text">Please enter a valid email address.</span>
        )}
        <input name="company" placeholder="Company Name" value={formData.company} onChange={handleChange} />
        <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required />
        <button type="submit" disabled={loading}>
            {loading ? (
            <>
                <span className="spinner" /> Sending...
            </>
            ) : (
            'Send Message'
            )}
        </button>
      </form>

      {success && <p className="success-msg">{success}</p>}
      {error && <p className="error-msg">{error}</p>}
      <Map />
    </div>
  );
}

export default Contact;
