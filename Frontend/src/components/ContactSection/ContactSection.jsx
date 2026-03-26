import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './ContactSection.css';

const SERVICES = ['Web Development', 'Video Production', 'UI/UX Design', 'Brand Identity', 'SEO & Marketing', 'Consultation'];
const CONTACT_DETAILS = [
  { label: 'Email', value: 'scenoxis@gmail.com', href: 'mailto:scenoxis@gmail.com', icon: '✉' },
  { label: 'Phone', value: '+91 62660 89196', href: 'tel:+916266089196', icon: '📞' },
  { label: 'Location', value: 'Punjab, India', href: '#', icon: '📍' },
];

const ContactSection = () => {
  const backendBaseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async e => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`${backendBaseUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          message: `Company: ${form.company || 'N/A'}\nService: ${form.service || 'N/A'}\n\n${form.message}`,
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setForm({ name: '', email: '', company: '', service: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setTimeout(() => setStatus(null), 5000);
    }
  };

  return (
    <section id="contact" className="contact-section section">
      {/* Ambient glow */}
      <div className="contact-section__glow" />

      <div className="container">
        <div className="contact-section__grid">
          {/* ── Left: Info ── */}
          <motion.div
            className="contact-section__left"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="section-label">Start a Project</span>
            <h2 className="contact-section__heading">
              Let's build <br />
              the <span className="text-gradient">future.</span>
            </h2>
            <p className="contact-section__sub">
              Tell us what you're building. We'll respond within 24 hours with a tailored plan.
            </p>

            <div className="contact-section__details">
              {CONTACT_DETAILS.map((d, i) => (
                <a key={i} href={d.href} className="contact-section__detail">
                  <span className="contact-section__detail-icon">{d.icon}</span>
                  <div>
                    <div className="contact-section__detail-label">{d.label}</div>
                    <div className="contact-section__detail-value">{d.value}</div>
                  </div>
                </a>
              ))}
            </div>

            <div className="contact-section__socials">
              {[
                { label: 'LinkedIn', href: '#', icon: 'in' },
                { label: 'Instagram', href: '#', icon: '◉' },
                { label: 'Twitter', href: '#', icon: '𝕏' },
                { label: 'Dribbble', href: '#', icon: '⊕' },
              ].map((s, i) => (
                <a key={i} href={s.href} className="contact-section__social" aria-label={s.label}>
                  <span>{s.icon}</span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* ── Right: Form ── */}
          <motion.div
            className="contact-section__right"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="contact-form-card">
              <div className="contact-form-card__header">
                <div className="contact-form-card__dots">
                  <span style={{ background: '#ff5f57' }} />
                  <span style={{ background: '#febc2e' }} />
                  <span style={{ background: '#28c840' }} />
                </div>
                <span className="contact-form-card__title">new_project.jsx</span>
              </div>

              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label>Your Name *</label>
                    <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Jane Smith" required />
                  </div>
                  <div className="contact-form__field">
                    <label>Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="jane@company.com" required />
                  </div>
                </div>

                <div className="contact-form__row">
                  <div className="contact-form__field">
                    <label>Company</label>
                    <input type="text" name="company" value={form.company} onChange={handleChange} placeholder="Acme Corp." />
                  </div>
                  <div className="contact-form__field">
                    <label>Service Needed</label>
                    <select name="service" value={form.service} onChange={handleChange}>
                      <option value="">Select a service…</option>
                      {SERVICES.map((s, i) => <option key={i} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div className="contact-form__field">
                  <label>Project Details *</label>
                  <textarea name="message" value={form.message} onChange={handleChange} rows="5" placeholder="Tell us about your goals, timeline, and budget…" required />
                </div>

                <button
                  type="submit"
                  className={`contact-form__submit ${status}`}
                  disabled={status === 'sending'}
                >
                  {status === 'sending' && <span className="contact-form__spinner" />}
                  {status === 'sending' ? 'Sending…'
                    : status === 'success' ? '✓ Message Sent!'
                    : status === 'error' ? '✕ Try Again'
                    : 'Send Message →'}
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;