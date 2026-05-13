import React, { useState } from 'react';
import './Pages.css';

function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.name && form.email && form.message) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setForm({ name: '', email: '', message: '' });
    setSubmitted(false);
  };

  return (
    <div className="page page-contact">
      <section className="page-header">
        <div className="page-badge">💌 Get in Touch 💌</div>
        <h1 className="page-title">Contact <span className="highlight">Us</span></h1>
        <p className="page-sub">
          Send us some love! We'd be thrilled to hear from you. 🌸
        </p>
      </section>

      <div className="contact-layout">
        {/* Info cards */}
        <div className="contact-info">
          {[
            { icon: '📍', title: 'Find Us', detail: 'Malibu, Barbie Dreamhouse Lane' },
            { icon: '📞', title: 'Call Us', detail: '1-800-BARBIE-WORLD' },
            { icon: '📧', title: 'Email Us', detail: 'hello@barbieworld.pink' },
          ].map((item, i) => (
            <div className="info-card" key={i} style={{ animationDelay: `${i * 0.12}s` }}>
              <span className="info-icon">{item.icon}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="contact-form-wrapper">
          {submitted ? (
            <div className="success-box">
              <div className="success-emoji">🎉</div>
              <h2>Yay! Message Sent!</h2>
              <p>
                Thank you, <strong>{form.name}</strong>! We received your message
                and will sprinkle some magic your way soon. 💖
              </p>
              <button className="btn btn-primary" onClick={handleReset}>
                Send Another 💌
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Your Name 💅</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="e.g. Barbie Smith"
                  value={form.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">Email Address 📧</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="barbie@example.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Your Message 💬</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Share your sparkle thoughts here..."
                  value={form.message}
                  onChange={handleChange}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary btn-full">
                Send with Love 💖
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default Contact;
