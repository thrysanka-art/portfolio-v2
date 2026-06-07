'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prevY = useRef(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > prevY.current && y > 150);
      prevY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      animate={{ y: hidden ? -100 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: '0 1.5rem',
      }}
    >
      <div
        className={`glass transition-all duration-500 ${scrolled ? 'glass-bright' : ''}`}
        style={{
          maxWidth: '1200px',
          margin: '1rem auto',
          borderRadius: '16px',
          padding: '1rem 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: scrolled ? '0 8px 40px rgba(0,0,0,0.4)' : 'none',
        }}
      >
        {/* Logo */}
        <a
          href="#hero"
          onClick={(e) => { e.preventDefault(); handleNav('#hero'); }}
          style={{ textDecoration: 'none' }}
        >
          <span
            className="gradient-text section-heading"
            style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.08em' }}
          >
            SS
          </span>
        </a>

        {/* Desktop Links */}
        <div className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
              style={{
                color: 'rgba(240,244,255,0.7)',
                textDecoration: 'none',
                fontSize: '0.875rem',
                fontWeight: 500,
                letterSpacing: '0.04em',
                transition: 'color 0.2s, text-shadow 0.2s',
                cursor: 'none',
              }}
              onMouseEnter={(e) => {
                (e.target as HTMLElement).style.color = '#ffffff';
                (e.target as HTMLElement).style.textShadow = '0 0 12px #ffffff';
              }}
              onMouseLeave={(e) => {
                (e.target as HTMLElement).style.color = 'rgba(240,244,255,0.7)';
                (e.target as HTMLElement).style.textShadow = 'none';
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=sreesankar6181@gmail.com"
            style={{
              background: '#ffffff',
              color: '#000000',
              padding: '0.5rem 1.25rem',
              borderRadius: '50px',
              textDecoration: 'none',
              fontSize: '0.875rem',
              fontWeight: 600,
              letterSpacing: '0.04em',
              boxShadow: '0 0 20px rgba(255, 255, 255, 0.15)',
              transition: 'all 0.3s ease',
              cursor: 'none',
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLElement).style.boxShadow = '0 0 30px rgba(255, 255, 255, 0.4)';
              (e.target as HTMLElement).style.transform = 'scale(1.05)';
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLElement).style.boxShadow = '0 0 20px rgba(255, 255, 255, 0.15)';
              (e.target as HTMLElement).style.transform = 'scale(1)';
            }}
          >
            Hire Me
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            cursor: 'none',
            flexDirection: 'column',
            gap: '5px',
            padding: '4px',
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              style={{
                display: 'block',
                width: '24px',
                height: '2px',
                background: '#ffffff',
                borderRadius: '2px',
                transition: 'all 0.3s',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(5px, 5px)'
                  : i === 1 ? 'opacity(0)'
                  : 'rotate(-45deg) translate(5px,-5px)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}
            />
          ))}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="glass"
            style={{
              maxWidth: '1200px',
              margin: '0 auto',
              borderRadius: '16px',
              padding: '1.5rem 2rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); handleNav(link.href); }}
                style={{
                  color: 'rgba(240,244,255,0.8)',
                  textDecoration: 'none',
                  fontSize: '1rem',
                  fontWeight: 500,
                }}
              >
                {link.label}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  );
}
