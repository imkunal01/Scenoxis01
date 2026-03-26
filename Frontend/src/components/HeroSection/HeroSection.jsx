import React from 'react';
import { motion } from 'framer-motion';
import SoftAurora from '../SoftAurora/SoftAurora';
import './HeroSection.css';

const WORDS = ['Build', 'stunning', 'digital', 'experiences', 'faster.'];

const HeroSection = () => {
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToWork = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVar = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const wordVar = {
    hidden: { y: 80, opacity: 0, skewY: 4 },
    visible: { y: 0, opacity: 1, skewY: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };
  const fadeUp = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };
  return (
    <section className="hero" id="hero">
      <div className="hero__aurora">
        <SoftAurora
          speed={0.6}
          scale={1.5}
          brightness={1}
          color1="#f7f7f7"
          color2="#e100ff"
          noiseFrequency={2.5}
          noiseAmplitude={1}
          bandHeight={0.5}
          bandSpread={1}
          octaveDecay={0.1}
          layerOffset={0}
          colorSpeed={1}
          enableMouseInteraction
          mouseInfluence={0.25}
        />
      </div>

      <div className="hero__container">
        {/* ── Left Content ── */}
        <div className="hero__content">

          {/* Badge */}
          <motion.div
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <span className="hero__badge-dot" />
            Premium Creative Agency
            <span className="hero__badge-arrow">↗</span>
          </motion.div>

          {/* Title — word by word reveal */}
          <motion.h1
            className="hero__title"
            variants={containerVar}
            initial="hidden"
            animate="visible"
          >
            {WORDS.map((word, i) => (
              <span key={i} className="hero__word-wrap" aria-hidden={i > 0 ? undefined : "false"}>
                <motion.span
                  className={`hero__word ${word === 'faster.' ? 'hero__word--highlight' : ''}`}
                  variants={wordVar}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </motion.h1>

          {/* Sub */}
          <motion.p
            className="hero__sub"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.65 }}
          >
            Scenoxis is a premium agency crafting high-converting websites,
            cinematic videos & bold brand identities. We turn complex
            challenges into elegant digital solutions.
          </motion.p>

          {/* Actions */}
          <motion.div
            className="hero__actions"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.75 }}
          >
            <button className="hero__btn hero__btn--primary" onClick={scrollToContact}>
              Start a Project
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
            <button className="hero__btn hero__btn--secondary" onClick={scrollToWork}>
              View Our Work
            </button>
          </motion.div>

          {/* Tags */}
          <motion.div
            className="hero__tags"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ delay: 0.85 }}
          >
            {['⚡ Rapid Delivery', '📱 Fully Responsive', '💎 Premium Design', '🛡️ Scalable Tech'].map((tag, i) => (
              <span key={i} className="hero__tag">{tag}</span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
      >
        <div className="hero__scroll-line" />
        <span>Scroll</span>
      </motion.div>
    </section>
  );
};

export default HeroSection;