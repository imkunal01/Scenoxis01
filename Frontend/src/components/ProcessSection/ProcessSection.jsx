import React from 'react';
import { motion } from 'framer-motion';
import './ProcessSection.css';

const STEPS = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We deep-dive into your goals, audience, and market to build a shared foundation before a single pixel is placed.',
    icon: '🔍',
    accent: 'var(--electric)',
  },
  {
    num: '02',
    title: 'Strategy',
    desc: 'A clear roadmap, architecture, and creative direction defined so every decision has purpose and drives results.',
    icon: '🧭',
    accent: 'var(--violet)',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'High-fidelity prototypes with your real content — not lorem ipsum. We design for conversion, not just aesthetics.',
    icon: '✦',
    accent: 'var(--gold)',
  },
  {
    num: '04',
    title: 'Build',
    desc: 'Clean, scalable code shipped in sprints with continuous demos. No black-box development here.',
    icon: '⚡',
    accent: 'var(--rose)',
  },
  {
    num: '05',
    title: 'Launch & Grow',
    desc: 'Deployment, performance tuning, SEO warm-up, and ongoing support so your product keeps improving after day one.',
    icon: '🚀',
    accent: 'var(--electric)',
  },
];

const ProcessSection = () => {
  return (
    <section id="process" className="process-section section">
      <div className="container">
        {/* Header */}
        <motion.div
          className="process-section__header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">How We Work</span>
          <h2 className="section-title">Our <span className="text-gradient">Process</span></h2>
          <p className="section-subtitle">
            Five stages, zero surprises — a repeatable process that turns ideas into shipped products.
          </p>
        </motion.div>

        {/* Step Cards */}
        <div className="process-steps">
          {/* Connector line */}
          <div className="process-steps__line" />

          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              className="process-step"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Number bubble */}
              <div className="process-step__bubble" style={{ background: `${step.accent}18`, borderColor: `${step.accent}44`, color: step.accent }}>
                <span className="process-step__icon">{step.icon}</span>
              </div>

              <div className="process-step__connector" />

              <div className="process-step__card">
                <div className="process-step__meta">
                  <span className="process-step__num" style={{ color: step.accent }}>{step.num}</span>
                  <h3 className="process-step__title">{step.title}</h3>
                </div>
                <p className="process-step__desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProcessSection;
