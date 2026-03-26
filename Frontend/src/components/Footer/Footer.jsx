import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Logo from '../Logo/Logo';
import './Footer.css';

const FOOTER_LINKS = {
  Services: [
    { name: 'Web Development', href: '/#services' },
    { name: 'UI/UX Design',    href: '/#services' },
    { name: 'Video Production',href: '/#services' },
    { name: 'Brand Strategy',  href: '/#services' },
  ],
  Company: [
    { name: 'About Us',  href: '/#about' },
    { name: 'Our Team',  href: '/#team' },
    { name: 'Work',      href: '/work' },
    { name: 'Contact',   href: '/#contact' },
  ],
  Resources: [
    { name: 'Case Studies', href: '#' },
    { name: 'Process',      href: '/#process' },
    { name: 'Blog',         href: '#' },
    { name: 'Careers',      href: '#' },
  ],
};

const SOCIALS = [
  { label: 'LinkedIn',  href: '#', icon: 'in' },
  { label: 'Instagram', href: '#', icon: '◉' },
  { label: 'Twitter',   href: '#', icon: '𝕏' },
  { label: 'Dribbble',  href: '#', icon: '⊕' },
  { label: 'GitHub',    href: '#', icon: 'GH' },
];

const scrollToSection = (href) => {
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

const Footer = () => (
  <footer className="footer">
    <div className="footer__top-line" />

    <div className="container">
      <div className="footer__grid">
        {/* Brand */}
        <div className="footer__brand">
          <Logo size={30} showText={true} />
          <p className="footer__tagline">
            Bringing visions to life through design, engineering, and storytelling. Built different, built to last.
          </p>
          <div className="footer__socials">
            {SOCIALS.map((s, i) => (
              <a key={i} href={s.href} className="footer__social" aria-label={s.label}>
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Links */}
        {Object.entries(FOOTER_LINKS).map(([group, links]) => (
          <div key={group} className="footer__link-group">
            <h4 className="footer__link-title">{group}</h4>
            <ul className="footer__link-list">
              {links.map((link, i) => (
                <li key={i}>
                  {link.href.startsWith('/#') ? (
                    <button className="footer__link" onClick={() => scrollToSection(link.href)}>
                      {link.name}
                    </button>
                  ) : (
                    <Link to={link.href} className="footer__link">{link.name}</Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className="footer__bottom">
        <p className="footer__copy">© {new Date().getFullYear()} Scenoxis. All rights reserved.</p>
        <div className="footer__legal">
          <a href="#" className="footer__legal-link">Privacy</a>
          <a href="#" className="footer__legal-link">Terms</a>
          <a href="#" className="footer__legal-link">Cookies</a>
        </div>
        <button className="footer__scroll-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 14l5-5 5 5"/>
          </svg>
        </button>
      </div>
    </div>
  </footer>
);

export default Footer;
