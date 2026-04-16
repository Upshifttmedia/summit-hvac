'use client';

import { useState, useEffect } from 'react';
import { Phone, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
        backgroundColor: scrolled ? 'rgba(13,17,23,0.95)' : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(232,100,26,0.3)' : '1px solid transparent',
      }}
    >
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '72px',
        }}
      >
        {/* Logo */}
        <a href="/" style={{ textDecoration: 'none', lineHeight: 1.1 }}>
          <div
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 900,
              fontSize: '1.4rem',
              textTransform: 'uppercase',
              letterSpacing: '0.02em',
              color: 'var(--white)',
            }}
          >
            Summit{' '}
            <span style={{ color: 'var(--ember)' }}>Heating</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 600,
              fontSize: '0.65rem',
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--ash)',
              marginTop: '1px',
            }}
          >
            &amp; Cooling · Santa Cruz Co.
          </div>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex" style={{ alignItems: 'center', gap: '2rem' }}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-barlow-condensed)',
                fontWeight: 600,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--ash)',
                transition: 'color 0.2s ease',
                padding: '4px 0',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ember)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ash)')}
            >
              {link.label}
            </button>
          ))}
          <a
            href="tel:8314259125"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              backgroundColor: 'var(--ember)',
              color: 'var(--white)',
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 700,
              fontSize: '1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              padding: '0.5rem 1.1rem',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'background-color 0.2s ease',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--ember-glow)')}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--ember)')}
          >
            <Phone size={15} />
            (831) 425-9125
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          className="flex md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          style={{
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--white)',
            padding: '4px',
          }}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              overflow: 'hidden',
              backgroundColor: 'rgba(13,17,23,0.98)',
              borderTop: '1px solid rgba(232,100,26,0.2)',
            }}
          >
            <div style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0' }}>
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 600,
                    fontSize: '1.3rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'var(--ash)',
                    textAlign: 'left',
                    padding: '0.75rem 0',
                    borderBottom: '1px solid rgba(139,144,153,0.1)',
                    transition: 'color 0.2s ease',
                  }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href="tel:8314259125"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  backgroundColor: 'var(--ember)',
                  color: 'var(--white)',
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  padding: '0.75rem 1rem',
                  borderRadius: '2px',
                  textDecoration: 'none',
                  marginTop: '1rem',
                  justifyContent: 'center',
                }}
              >
                <Phone size={16} />
                (831) 425-9125
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
