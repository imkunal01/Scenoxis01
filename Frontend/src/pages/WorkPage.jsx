import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import './WorkPage.css';

const FILTERS = [
  { id: 'all',    label: 'All Work',  icon: '✦' },
  { id: 'web',    label: 'Web Dev',   icon: '💻' },
  { id: 'design', label: 'Design',    icon: '🎨' },
  { id: 'video',  label: 'Video',     icon: '🎬' },
];

const PLACEHOLDER_PROJECTS = [
  { _id: 'w1',  category: 'web',    year: '2024', title: 'NeuroCommerce Dashboard',    description: 'AI-powered e-commerce analytics platform with real-time inventory and predictive sales forecasting.', tags: ['React', 'Next.js', 'AI'], accent: '#00F5D4', externalUrl: '#' },
  { _id: 'w2',  category: 'web',    year: '2024', title: 'Pulse Finance App',          description: 'Sleek personal finance tracker with budgeting tools, investment insights and smart alerts.', tags: ['TypeScript', 'Node', 'PostgreSQL'], accent: '#C084FC', externalUrl: '#' },
  { _id: 'w3',  category: 'web',    year: '2023', title: 'MindCare Platform',          description: 'Digital mental-wellness platform trusted by 50k+ users across 20 countries.', tags: ['React', 'Firebase', 'PWA'], accent: '#FFD166', externalUrl: '#' },
  { _id: 'w4',  category: 'web',    year: '2023', title: 'Elevate SaaS Dashboard',     description: 'Full-featured B2B SaaS analytics dashboard with real-time charts and team management.', tags: ['Vue', 'D3.js', 'GraphQL'], accent: '#FF6B6B', externalUrl: '#' },
  { _id: 'w5',  category: 'design', year: '2024', title: 'Nova Brand System',          description: 'Full brand identity & design system for a Series-B SaaS company — logo, tokens, components.', tags: ['Figma', 'Brand', 'Design System'], accent: '#C084FC', embedSrc: null },
  { _id: 'w6',  category: 'design', year: '2024', title: 'Kinetic Mobile App',         description: 'Complete UI/UX redesign for a fitness app — onboarding, workouts, progress tracking.', tags: ['Figma', 'Mobile', 'UX Research'], accent: '#FF6B6B', embedSrc: null },
  { _id: 'w7',  category: 'design', year: '2023', title: 'Lumina E-Commerce',          description: 'Conversion-focused e-commerce experience design with A/B tested checkout flow.', tags: ['Figma', 'E-Commerce', 'CRO'], accent: '#00F5D4', embedSrc: null },
  { _id: 'w8',  category: 'video',  year: '2024', title: 'Elevate — Product Launch',   description: 'Cinematic 3-minute launch film featuring 4K footage, custom VFX and orchestral sound design.', tags: ['Premiere Pro', '4K', 'After Effects'], accent: '#FFD166', embedSrc: null },
  { _id: 'w9',  category: 'video',  year: '2024', title: 'Brandscapes — Campaign',     description: 'Multi-platform advertising campaign spanning 60 seconds of immersive brand storytelling.', tags: ['DaVinci', 'Color Grading', 'VFX'], accent: '#00F5D4', embedSrc: null },
  { _id: 'w10', category: 'video',  year: '2023', title: 'HealthTech Documentary',     description: 'A 20-minute documentary exploring the future of healthcare through patient stories.', tags: ['Documentary', 'Sound Design', '4K'], accent: '#C084FC', embedSrc: null },
];

const BG_MAP = {
  '#00F5D4': 'radial-gradient(circle at 30% 40%, rgba(0,245,212,0.14) 0%, transparent 65%)',
  '#C084FC': 'radial-gradient(circle at 70% 40%, rgba(192,132,252,0.14) 0%, transparent 65%)',
  '#FFD166': 'radial-gradient(circle at 50% 30%, rgba(255,209,102,0.12) 0%, transparent 65%)',
  '#FF6B6B': 'radial-gradient(circle at 40% 60%, rgba(255,107,107,0.12) 0%, transparent 65%)',
};

const containerVar = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};
const cardVar = {
  hidden: { y: 32, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const ProjectCard = ({ project }) => {
  const bg = BG_MAP[project.accent] || BG_MAP['#00F5D4'];
  const catLabel = { web: 'Web Dev', design: 'Design', video: 'Video' }[project.category] || project.category;
  return (
    <motion.div className="work-card" variants={cardVar} layout>
      <div className="work-card__visual" style={{ background: bg }}>
        {project.embedSrc ? (
          <iframe src={project.embedSrc} title={project.title} className="work-card__iframe" allowFullScreen loading="lazy" />
        ) : (
          <div className="work-card__placeholder">
            <span style={{ color: project.accent, fontSize: '2.5rem', fontFamily: 'var(--font-mono)', fontWeight: 700, opacity: 0.5 }}>
              {project.category === 'video' ? '▶' : project.category === 'design' ? '✦' : '</>'}
            </span>
          </div>
        )}
        <div className="work-card__badges">
          <span className="work-card__year">{project.year}</span>
          <span className="work-card__cat" style={{ color: project.accent, background: `${project.accent}18`, borderColor: `${project.accent}44` }}>
            {catLabel}
          </span>
        </div>
      </div>
      <div className="work-card__body">
        <h3 className="work-card__title">{project.title}</h3>
        <p className="work-card__desc">{project.description}</p>
        <div className="work-card__tags">
          {(project.tags || []).map((t, i) => (
            <span key={i} className="work-card__tag" style={{ color: project.accent, borderColor: `${project.accent}33` }}>{t}</span>
          ))}
        </div>
        <button
          className="work-card__btn"
          style={{ color: project.accent, borderColor: `${project.accent}44` }}
          onClick={() => project.externalUrl && project.externalUrl !== '#' && window.open(project.externalUrl, '_blank')}
        >
          {project.category === 'video' ? 'Watch' : project.category === 'design' ? 'View Case Study' : 'Visit Site'}
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M7 7h10v10"/>
          </svg>
        </button>
      </div>
    </motion.div>
  );
};

const WorkPage = () => {
  const backendBaseUrl = import.meta.env.VITE_BACKEND_URL || 'http://localhost:5000';
  const [activeFilter, setActiveFilter] = useState('all');
  const [allProjects, setAllProjects]   = useState([]);
  const [loading, setLoading]           = useState(true);
  const [offline, setOffline]           = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    let mounted = true;
    fetch(`${backendBaseUrl}/api/portfolio`)
      .then(r => r.json())
      .then(data => {
        if (!mounted) return;
        if (data?.success && Array.isArray(data.data) && data.data.length > 0) {
          setAllProjects(data.data);
        } else {
          setAllProjects(PLACEHOLDER_PROJECTS);
          setOffline(true);
        }
      })
      .catch(() => { if (mounted) { setAllProjects(PLACEHOLDER_PROJECTS); setOffline(true); } })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, [backendBaseUrl]);

  const filtered = activeFilter === 'all'
    ? allProjects
    : allProjects.filter(p => p.category === activeFilter);

  return (
    <div className="work-page">
      {/* Hero */}
      <div className="work-page__hero">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="work-page__hero-content"
          >
            <Link to="/" className="work-page__back">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M19 12H5M12 5l-7 7 7 7"/></svg>
              Back to Home
            </Link>
            <span className="section-label">Our Portfolio</span>
            <h1 className="work-page__title">
              All Our <span className="text-gradient">Work</span>
            </h1>
            <p className="work-page__subtitle">
              {allProjects.length} projects spanning web development, UI/UX design, and video production.
              {offline && <span className="work-page__offline"> (Sample projects — backend offline)</span>}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="work-page__content">
        <div className="container">
          {/* Filters */}
          <div className="work-page__filters">
            {FILTERS.map(f => {
              const count = f.id === 'all' ? allProjects.length : allProjects.filter(p => p.category === f.id).length;
              return (
                <button
                  key={f.id}
                  className={`work-page__filter ${activeFilter === f.id ? 'work-page__filter--active' : ''}`}
                  onClick={() => setActiveFilter(f.id)}
                >
                  <span>{f.icon}</span>
                  {f.label}
                  <span className="work-page__filter-count">({count})</span>
                  {activeFilter === f.id && (
                    <motion.span
                      className="work-page__filter-pill"
                      layoutId="workFilterPill"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter}
              className="work-page__grid"
              variants={containerVar}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.18 } }}
            >
              {loading && (
                <div className="work-page__loading">
                  <div className="work-page__spinner" />
                  <span>Loading projects…</span>
                </div>
              )}
              {!loading && filtered.length === 0 && (
                <div className="work-page__empty">No projects in this category yet.</div>
              )}
              {!loading && filtered.map((p, i) => (
                <ProjectCard key={p._id || i} project={p} />
              ))}
            </motion.div>
          </AnimatePresence>

          {/* CTA */}
          <div className="work-page__cta">
            <p>Inspired by what you see?</p>
            <Link to="/#contact" onClick={() => { setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); }} className="btn btn-primary">
              Start Your Project →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WorkPage;
