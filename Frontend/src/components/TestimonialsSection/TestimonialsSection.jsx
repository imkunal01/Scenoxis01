import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './TestimonialsSection.css';

const TESTIMONIALS = [
  {
    id: 1,
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'TechStart Inc.',
    initials: 'SJ',
    color: 'var(--electric)',
    quote: 'Scenoxis transformed our brand identity completely. Their attention to detail and creative vision exceeded our expectations. The team delivered beyond what we imagined possible in the timeframe.',
    rating: 5,
    project: 'Brand Identity & Web Design',
  },
  {
    id: 2,
    name: 'Michael Chen',
    role: 'Marketing Director',
    company: 'Creative Agency',
    initials: 'MC',
    color: 'var(--violet)',
    quote: 'The video production quality is outstanding. They captured our vision perfectly and delivered a cinematic experience that elevated our product launch to a completely different level.',
    rating: 5,
    project: 'Product Launch Video',
  },
  {
    id: 3,
    name: 'Emily Rodriguez',
    role: 'Founder',
    company: 'EcoVision',
    initials: 'ER',
    color: 'var(--gold)',
    quote: 'Working with Scenoxis was a game-changer. Their web development skills and design expertise helped us create a platform that truly represents our mission and converts visitors into customers.',
    rating: 5,
    project: 'E-commerce Platform',
  },
  {
    id: 4,
    name: 'David Thompson',
    role: 'Creative Director',
    company: 'Fashion Forward',
    initials: 'DT',
    color: 'var(--rose)',
    quote: "The team's creativity and technical expertise are unmatched. They brought our fashion campaign to life with stunning visuals and seamless execution. Highly recommend.",
    rating: 5,
    project: 'Fashion Campaign',
  },
];

const Stars = ({ count, color }) => (
  <div style={{ display: 'flex', gap: '3px' }}>
    {Array.from({ length: count }).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={color}>
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
);

const TestimonialsSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent(p => (p + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(t);
  }, []);

  const prev = () => setCurrent(p => (p - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setCurrent(p => (p + 1) % TESTIMONIALS.length);

  const active = TESTIMONIALS[current];

  return (
    <section className="testimonials-section section">
      <div className="container">
        <motion.div
          className="testimonials-section__header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Client Love</span>
          <h2 className="section-title">Real <span className="text-gradient">Results.</span></h2>
          <p className="section-subtitle">Don't just take our word for it — hear from the people we've built for.</p>
        </motion.div>

        <div className="testimonials-section__body">
          {/* Left — big quote */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              className="testimonials-section__quote-card"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="testimonials-section__big-quote" style={{ color: active.color }}>"</div>
              <blockquote className="testimonials-section__quote">{active.quote}</blockquote>

              <div className="testimonials-section__author">
                <div className="testimonials-section__avatar" style={{ background: `${active.color}22`, borderColor: `${active.color}44`, color: active.color }}>
                  {active.initials}
                </div>
                <div className="testimonials-section__author-info">
                  <strong className="testimonials-section__name">{active.name}</strong>
                  <span className="testimonials-section__role">{active.role}, {active.company}</span>
                  <Stars count={active.rating} color={active.color} />
                </div>
                <span className="testimonials-section__project-tag" style={{ color: active.color, borderColor: `${active.color}33`, background: `${active.color}11` }}>
                  {active.project}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Right — stacked preview cards */}
          <div className="testimonials-section__stack">
            {TESTIMONIALS.map((t, i) => (
              <button
                key={t.id}
                className={`testimonials-section__mini-card ${i === current ? 'testimonials-section__mini-card--active' : ''}`}
                onClick={() => setCurrent(i)}
                style={{ borderColor: i === current ? t.color : 'var(--border)', background: i === current ? `${t.color}08` : 'var(--card)' }}
              >
                <div className="testimonials-section__mini-avatar" style={{ color: t.color, background: `${t.color}18` }}>{t.initials}</div>
                <div>
                  <div className="testimonials-section__mini-name">{t.name}</div>
                  <div className="testimonials-section__mini-company">{t.company}</div>
                </div>
                {i === current && <div className="testimonials-section__mini-active-dot" style={{ background: t.color }} />}
              </button>
            ))}
          </div>
        </div>

        {/* Controls */}
        <div className="testimonials-section__controls">
          <div className="testimonials-section__dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                className={`testimonials-section__dot ${i === current ? 'testimonials-section__dot--active' : ''}`}
                style={{ background: i === current ? active.color : 'var(--border)' }}
                onClick={() => setCurrent(i)}
              />
            ))}
          </div>
          <div className="testimonials-section__nav">
            <button className="testimonials-section__nav-btn" onClick={prev}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
            </button>
            <button className="testimonials-section__nav-btn" onClick={next}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
