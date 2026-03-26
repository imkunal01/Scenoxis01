import React from 'react';
import { motion } from 'framer-motion';
import './AboutSection.css';

const STATS = [
  { value: '4+',   label: 'Years in Business', accent: 'var(--electric)' },
  { value: '120+', label: 'Projects Delivered', accent: 'var(--violet)' },
  { value: '50+',  label: 'Happy Clients',      accent: 'var(--gold)' },
  { value: '98%',  label: 'Satisfaction Rate',  accent: 'var(--rose)' },
];

const VALUES = [
  { label: 'Craft-First',  desc: 'Every pixel, every line of code intentional.' },
  { label: 'Transparent',  desc: 'No surprises — clear communication every step.' },
  { label: 'Outcome-Led',  desc: 'We measure success by your business results.' },
];

const AboutSection = () => {
  return (
    <section id="about" className="about-section section">
      <div className="container">
        <div className="about-section__grid">
          {/* Left — Content */}
          <div className="about-section__content">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="section-label">About Scenoxis</span>
              <h2 className="section-title about-section__title">
                We are a studio<br />
                obsessed with <span className="text-gradient">craft.</span>
              </h2>
              <p className="about-section__para">
                Founded in 2021, Scenoxis is a boutique creative agency blending design excellence with engineering precision. We work with ambitious brands — from ambitious founders to Fortune 500 teams — to craft digital products that stand out and drive real growth.
              </p>
              <p className="about-section__para">
                Our team of designers, developers, and storytellers operate at the intersection of art and technology. We don't do templates. We don't do average. Every project is built from first principles, tailored to your specific goals.
              </p>

              {/* Values */}
              <div className="about-section__values">
                {VALUES.map((v, i) => (
                  <motion.div
                    key={i}
                    className="about-section__value"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.3, duration: 0.5 }}
                  >
                    <span className="about-section__value-dot" />
                    <div>
                      <strong>{v.label}</strong>
                      <span> — {v.desc}</span>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.button
                className="btn btn-primary about-section__cta"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
              >
                Work With Us →
              </motion.button>
            </motion.div>
          </div>

          {/* Right — Stats Grid */}
          <motion.div
            className="about-section__stats"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Decorative code block */}
            <div className="about-section__code-card">
              <div className="about-section__code-header">
                <span style={{background:'#ff5f57'}} />
                <span style={{background:'#febc2e'}} />
                <span style={{background:'#28c840'}} />
                <span className="about-section__code-file">about.json</span>
              </div>
              <div className="about-section__code-body">
                <div className="about-section__code-line"><span className="ck">"founded"</span>: <span className="cv">"2021"</span>,</div>
                <div className="about-section__code-line"><span className="ck">"based_in"</span>: <span className="cv">"Punjab, India"</span>,</div>
                <div className="about-section__code-line"><span className="ck">"specialties"</span>: [</div>
                <div className="about-section__code-line" style={{paddingLeft:'1.5rem'}}><span className="cv">"Web Dev"</span>, <span className="cv">"Design"</span>, <span className="cv">"Video"</span></div>
                <div className="about-section__code-line">],</div>
                <div className="about-section__code-line"><span className="ck">"status"</span>: <span className="cv--green">"open_for_work"</span></div>
              </div>
            </div>

            <div className="about-section__stat-grid">
              {STATS.map((s, i) => (
                <motion.div
                  key={i}
                  className="about-section__stat"
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, duration: 0.4 }}
                  style={{ borderColor: `${s.accent}22` }}
                >
                  <span className="about-section__stat-value" style={{ color: s.accent }}>{s.value}</span>
                  <span className="about-section__stat-label">{s.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
