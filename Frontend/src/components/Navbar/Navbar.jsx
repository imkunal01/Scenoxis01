import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Logo from '../Logo/Logo';
import './Navbar.css';

const navLinks = [
  { label: 'Work',     href: '/work' },
  { label: 'Services', href: '/#services' },
  { label: 'About',    href: '/#about' },
  { label: 'Process',  href: '/#process' },
  { label: 'Contact',  href: '/#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [activeSection, setActive] = useState('');
  const location = useLocation();

  /* ── Scroll detection ─────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Lock body when menu open ─ */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  /* ── Active section via IntersectionObserver ── */
  useEffect(() => {
    const ids = ['services','about','process','contact','portfolio'];
    const observers = ids.map(id => {
      const el = document.getElementById(id);
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => { if (entry.isIntersecting) setActive(id); },
        { rootMargin: '-40% 0px -50% 0px' }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach(io => io?.disconnect());
  }, [location]);

  const scrollTo = (href) => {
    setMenuOpen(false);
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.location.href = href;
      }
    }
  };

  return (
    <>
      <motion.header
        className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <div className="navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo size={32} showText={true} />
          </Link>

          {/* Desktop Links */}
          <nav className="navbar__links" aria-label="Main navigation">
            {navLinks.map(link => {
              const isActive = link.href.startsWith('/#')
                ? activeSection === link.href.replace('/#', '')
                : location.pathname === link.href;
              return link.href.startsWith('/#') ? (
                <button
                  key={link.label}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                  onClick={() => scrollTo(link.href)}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      className="navbar__link-dot"
                      layoutId="navDot"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ) : (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      className="navbar__link-dot"
                      layoutId="navDot"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA */}
          <div className="navbar__actions">
            <button
              className="navbar__cta"
              onClick={() => scrollTo('/#contact')}
            >
              Start a Project
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>

            {/* Hamburger */}
            <button
              className={`navbar__hamburger ${menuOpen ? 'navbar__hamburger--open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      {/* ── Full-Screen Mobile Menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="navbar__mobile-inner">
              <nav className="navbar__mobile-links">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -30 }}
                    transition={{ delay: 0.1 + i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {link.href.startsWith('/#') ? (
                      <button
                        className="navbar__mobile-link"
                        onClick={() => scrollTo(link.href)}
                      >
                        <span className="navbar__mobile-num">0{i + 1}</span>
                        {link.label}
                      </button>
                    ) : (
                      <Link
                        to={link.href}
                        className="navbar__mobile-link"
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="navbar__mobile-num">0{i + 1}</span>
                        {link.label}
                      </Link>
                    )}
                  </motion.div>
                ))}
              </nav>

              <div className="navbar__mobile-footer">
                <p>scenoxis@gmail.com</p>
                <p>+91 62660 89196</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
