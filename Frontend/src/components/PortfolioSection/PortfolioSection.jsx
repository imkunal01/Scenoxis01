import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './PortfolioSection.css';

const FILTERS = [
  { id: 'web',    label: 'Web Dev',   icon: '💻' },
  { id: 'design', label: 'Design',    icon: '🎨' },
  { id: 'video',  label: 'Video',     icon: '🎬' },
];

/* ── Hardcoded placeholders shown when backend is offline ── */
const PLACEHOLDER_PROJECTS = [
  {
    _id: 'p1', category: 'web', year: '2024',
    title: 'NeuroCommerce Dashboard',
    description: 'AI-powered e-commerce analytics platform with real-time inventory and predictive sales forecasting.',
    tags: ['React', 'Next.js', 'Tailwind', 'AI'],
    image: null, externalUrl: '#',
    accent: 'var(--electric)',
  },
  {
    _id: 'p2', category: 'web', year: '2024',
    title: 'Pulse Finance App',
    description: 'A sleek personal finance tracker with budgeting tools, investment insights and smart alerts.',
    tags: ['TypeScript', 'Node', 'PostgreSQL', 'Charts'],
    image: null, externalUrl: '#',
    accent: 'var(--violet)',
  },
  {
    _id: 'p3', category: 'web', year: '2023',
    title: 'MindCare Platform',
    description: 'Digital mental-wellness platform trusted by 50k+ users across 20 countries.',
    tags: ['React', 'Firebase', 'PWA', 'WebRTC'],
    image: null, externalUrl: '#',
    accent: 'var(--gold)',
  },
  {
    _id: 'p4', category: 'design', year: '2024',
    title: 'Nova Brand System',
    description: 'Full brand identity & design system for a Series-B SaaS company — logo, tokens, components.',
    tags: ['Figma', 'Brand', 'Design System'],
    image: null, embedSrc: null,
    accent: 'var(--violet)',
  },
  {
    _id: 'p5', category: 'design', year: '2024',
    title: 'Kinetic Mobile App',
    description: 'Complete UI/UX redesign for a fitness app — onboarding, workouts, progress tracking.',
    tags: ['Figma', 'Mobile', 'UX Research'],
    image: null, embedSrc: null,
    accent: 'var(--rose)',
  },
  {
    _id: 'p6', category: 'video', year: '2024',
    title: 'Elevate — Product Launch Film',
    description: 'Cinematic 3-minute launch film featuring 4K footage, custom VFX and orchestral sound design.',
    tags: ['Premiere Pro', '4K', 'After Effects', 'VFX'],
    image: null, embedSrc: null,
    accent: 'var(--gold)',
  },
];

const BG_PATTERNS = [
  `radial-gradient(circle at 30% 30%, rgba(0,245,212,0.12) 0%, transparent 60%)`,
  `radial-gradient(circle at 70% 70%, rgba(192,132,252,0.12) 0%, transparent 60%)`,
  `radial-gradient(circle at 50% 20%, rgba(255,209,102,0.10) 0%, transparent 60%)`,
  `radial-gradient(circle at 20% 70%, rgba(255,107,107,0.10) 0%, transparent 60%)`,
  `radial-gradient(circle at 80% 30%, rgba(0,245,212,0.08) 0%, transparent 60%)`,
  `radial-gradient(circle at 40% 80%, rgba(192,132,252,0.10) 0%, transparent 60%)`,
];

const containerVar = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
};
const cardVar = {
  hidden: { y: 32, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const ProjectCard = ({ project, index }) => {
  const bg = BG_PATTERNS[index % BG_PATTERNS.length];
  const accent = project.accent || 'var(--electric)';

  return (
    <motion.div className={`porto-card ${index === 0 ? 'porto-card--wide' : ''}`} variants={cardVar} layout>
      <div className="porto-card__visual" style={{ background: bg }}>
        <div className="porto-card__visual-inner">
          {project.embedSrc ? (
            <iframe src={project.embedSrc} title={project.title} className="porto-card__iframe" allowFullScreen loading="lazy" />
          ) : (
            <div className="porto-card__placeholder">
              <span className="porto-card__icon" style={{ color: accent }}>
                {project.category === 'video' ? '▶' : project.category === 'design' ? '✦' : '</>'}
              </span>
            </div>
          )}
        </div>
        <div className="porto-card__overlay">
          <span className="porto-card__year">{project.year}</span>
          <span className="porto-card__cat" style={{ color: accent, borderColor: `${accent}44`, background: `${accent}11` }}>
            {project.category === 'web' ? 'Web Dev' : project.category === 'design' ? 'Design' : 'Video'}
          </span>
        </div>
      </div>

      <div className="porto-card__info">
        <h3 className="porto-card__title">{project.title}</h3>
        <p className="porto-card__desc">{project.description}</p>
        <div className="porto-card__tags">
          {(project.tags || []).map((t, i) => (
            <span key={i} className="porto-card__tag" style={{ color: accent, borderColor: `${accent}33` }}>{t}</span>
          ))}
        </div>
        <button
          className="porto-card__btn"
          style={{ color: accent, borderColor: `${accent}44` }}
          onClick={() => window.open(project.externalUrl || project.embedSrc, '_blank')}
          disabled={!project.externalUrl && !project.embedSrc}
        >
          {project.category === 'video' ? 'Watch Film' : project.category === 'design' ? 'View Case Study' : 'Visit Live Site'}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M7 7h10v10"/>
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

const PortfolioSection = () => {
  const backendBaseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
  const [activeFilter, setActiveFilter] = useState('web');
  const [allProjects, setAllProjects]   = useState([]);
  const [loading, setLoading]           = useState(true);
  const [offline, setOffline]           = useState(false);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch(`${backendBaseUrl}/api/portfolio`)
      .then(r => r.json())
      .then(data => {
        if (!mounted) return;
        if (data?.success && Array.isArray(data.data) && data.data.length > 0) {
          setAllProjects(data.data);
          setOffline(false);
        } else {
          setAllProjects(PLACEHOLDER_PROJECTS);
          setOffline(true);
        }
      })
      .catch(() => {
        if (mounted) { setAllProjects(PLACEHOLDER_PROJECTS); setOffline(true); }
      })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [backendBaseUrl]);

  const filtered = allProjects.filter(p => p.category === activeFilter);

  return (
    <section id="portfolio" className="portfolio-section section">
      <div className="container">
        {/* Header */}
        <motion.div
          className="portfolio-section__header"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="section-label">Our Work</span>
          <h2 className="section-title">Creative Works <span className="text-gradient">Showcase</span></h2>
          <p className="section-subtitle">
            A curated look at our expertise across development, design and motion.
          </p>
          {offline && (
            <span className="portfolio-section__offline-badge">
              ⚡ Showing sample projects — backend offline
            </span>
          )}
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          className="portfolio-section__tabs"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          {FILTERS.map(f => (
            <button
              key={f.id}
              className={`portfolio-section__tab ${activeFilter === f.id ? 'portfolio-section__tab--active' : ''}`}
              onClick={() => setActiveFilter(f.id)}
            >
              <span>{f.icon}</span>
              {f.label}
              <span className="portfolio-section__tab-count">
                ({allProjects.filter(p => p.category === f.id).length})
              </span>
              {activeFilter === f.id && (
                <motion.span className="portfolio-section__tab-pill" layoutId="tabPill" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />
              )}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            className="porto-grid"
            variants={containerVar}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
          >
            {loading && (
              <div className="portfolio-section__loading">
                <div className="portfolio-section__spinner" />
                <span>Loading projects…</span>
              </div>
            )}
            {!loading && filtered.length === 0 && (
              <div className="portfolio-section__empty">No projects in this category yet.</div>
            )}
            {!loading && filtered.map((p, i) => (
              <ProjectCard key={p._id || p.id || i} project={p} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA */}
        <motion.div
          className="portfolio-section__cta"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p>Ready to build something extraordinary?</p>
          <button
            className="btn btn-primary"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start a Conversation →
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;