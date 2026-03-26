import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './ServicesSection.css';

const SERVICES = [
  {
    num: '01',
    title: 'Web Development',
    short: 'Blazing-fast, scalable web applications built on modern stacks.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>
      </svg>
    ),
    features: ['React / Next.js', 'Full-Stack APIs', 'E-Commerce', 'Performance Optimisation', 'SEO & Accessibility'],
    accent: 'var(--electric)',
  },
  {
    num: '02',
    title: 'UI/UX Design',
    short: 'User-centric interfaces that convert visitors into loyal customers.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/>
      </svg>
    ),
    features: ['Brand Identity', 'Design Systems', 'Wireframing & Prototyping', 'Mobile App Design', 'User Research'],
    accent: 'var(--violet)',
  },
  {
    num: '03',
    title: 'Video Production',
    short: 'Cinematic storytelling through high-end editing and motion graphics.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="13" height="10" rx="2"/><path d="M15 9l5-3v12l-5-3"/>
      </svg>
    ),
    features: ['4K Editing & Colour Grade', 'VFX & Motion Graphics', 'Sound Design', 'Corporate Films', 'Social Content'],
    accent: 'var(--gold)',
  },
  {
    num: '04',
    title: 'Brand Strategy',
    short: 'From naming to full visual identity — we define how the world sees you.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
      </svg>
    ),
    features: ['Logo & Identity Design', 'Brand Guidelines', 'Tone of Voice', 'Market Positioning', 'Packaging Design'],
    accent: 'var(--rose)',
  },
];

const ServicesSection = () => {
  const [openIdx, setOpenIdx] = useState(0);

  const toggle = (i) => setOpenIdx(prev => prev === i ? -1 : i);

  return (
    <section id="services" className="services-section section">
      <div className="container">
        {/* Header */}
        <motion.div
          className="services-section__header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Our Expertise</span>
          <h2 className="section-title">
            Solutions that{' '}
            <span className="text-gradient">scale.</span>
          </h2>
          <p className="section-subtitle">
            We combine technical precision with creative flair to deliver digital products that leave a lasting impact.
          </p>
        </motion.div>

        {/* Service Accordion List */}
        <div className="services-list">
          {SERVICES.map((service, i) => {
            const isOpen = openIdx === i;
            return (
              <motion.div
                key={i}
                className={`service-row ${isOpen ? 'service-row--open' : ''}`}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              >
                <button
                  className="service-row__trigger"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                >
                  <span className="service-row__num" style={{ color: service.accent }}>{service.num}</span>
                  <span className="service-row__icon-wrap" style={{ borderColor: `${service.accent}33`, background: `${service.accent}10` }}>
                    {service.icon}
                  </span>
                  <span className="service-row__title">{service.title}</span>
                  <span className="service-row__short">{service.short}</span>
                  <span className={`service-row__arrow ${isOpen ? 'service-row__arrow--up' : ''}`}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6"/>
                    </svg>
                  </span>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      className="service-row__expand"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="service-row__expand-inner">
                        <div className="service-row__features">
                          {service.features.map((f, j) => (
                            <span key={j} className="service-row__feature" style={{ borderColor: `${service.accent}33`, color: service.accent }}>
                              {f}
                            </span>
                          ))}
                        </div>
                        <button
                          className="service-row__cta"
                          style={{ background: service.accent }}
                          onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                        >
                          Get Started →
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;