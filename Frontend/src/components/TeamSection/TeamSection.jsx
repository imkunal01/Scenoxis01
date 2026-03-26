import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './TeamSection.css';

const TEAM = [
  {
    name: 'Kunal',
    role: 'Founder & Creative Director',
    desc: 'Visionary designer & strategist with a passion for building digital products that matter.',
    skills: ['Brand Strategy', 'Product Design', 'Leadership'],
    initials: 'K',
    accent: 'var(--electric)',
    bgAccent: '#00F5D4',
  },
  {
    name: 'Dev Lead',
    role: 'Full-Stack Engineer',
    desc: 'Architect of performant, scalable web applications. Loves clean code & great DX.',
    skills: ['React', 'Node.js', 'System Design'],
    initials: 'DL',
    accent: 'var(--violet)',
    bgAccent: '#C084FC',
  },
  {
    name: 'Motion Artist',
    role: 'Video Director & Editor',
    desc: 'Cinematic storyteller crafting compelling narratives through motion and light.',
    skills: ['4K Editing', 'VFX', 'Sound Design'],
    initials: 'MA',
    accent: 'var(--gold)',
    bgAccent: '#FFD166',
  },
  {
    name: 'UI Specialist',
    role: 'UI/UX Designer',
    desc: 'Pixel-perfect detail lover. Bridges the gap between user needs and beautiful interfaces.',
    skills: ['Figma', 'UX Research', 'Design Systems'],
    initials: 'US',
    accent: 'var(--rose)',
    bgAccent: '#FF6B6B',
  },
];

const TeamCard = ({ member, index }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="team-card"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ borderColor: hovered ? `${member.bgAccent}44` : 'var(--border)' }}
    >
      {/* Avatar */}
      <div
        className="team-card__avatar"
        style={{
          background: hovered
            ? `radial-gradient(circle at 40% 40%, ${member.bgAccent}30, ${member.bgAccent}08)`
            : 'var(--surface)',
          borderColor: hovered ? `${member.bgAccent}55` : 'var(--border)',
          transition: 'all 0.4s ease',
        }}
      >
        <span className="team-card__initials" style={{ color: member.accent }}>
          {member.initials}
        </span>
        {/* Glow ring */}
        {hovered && (
          <div
            className="team-card__glow-ring"
            style={{ boxShadow: `0 0 40px ${member.bgAccent}40` }}
          />
        )}
      </div>

      {/* Info */}
      <div className="team-card__info">
        <h3 className="team-card__name">{member.name}</h3>
        <span className="team-card__role" style={{ color: member.accent }}>{member.role}</span>
        <p className="team-card__desc">{member.desc}</p>

        {/* Skills */}
        <div className="team-card__skills">
          {member.skills.map((s, i) => (
            <span
              key={i}
              className="team-card__skill"
              style={{
                borderColor: hovered ? `${member.bgAccent}44` : 'var(--border)',
                color: hovered ? member.accent : 'var(--text-muted)',
                transition: `all ${0.2 + i * 0.05}s ease`,
              }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      {/* Corner accent */}
      <div
        className="team-card__corner"
        style={{ background: member.accent, opacity: hovered ? 0.2 : 0.05 }}
      />
    </motion.div>
  );
};

const TeamSection = () => (
  <section id="team" className="team-section section">
    <div className="container">
      <motion.div
        className="team-section__header"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="section-label">The Studio</span>
        <h2 className="section-title">Meet the <span className="text-gradient">Team</span></h2>
        <p className="section-subtitle">
          A small, focused team of dedicated creatives — big on quality, low on ego.
        </p>
      </motion.div>

      <div className="team-section__grid">
        {TEAM.map((member, i) => (
          <TeamCard key={i} member={member} index={i} />
        ))}
      </div>
    </div>
  </section>
);

export default TeamSection;
