'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const contactItems = [
  {
    icon: Phone,
    label: 'Phone',
    value: '(831) 425-9125',
    href: 'tel:8314259125',
  },
  {
    icon: Mail,
    label: 'Email',
    value: 'service@summitheating.com',
    href: 'mailto:service@summitheating.com',
  },
  {
    icon: MapPin,
    label: 'Service Area',
    value: 'Santa Cruz County & Surrounding',
    href: null,
  },
  {
    icon: Clock,
    label: 'Hours',
    value: 'Mon–Fri 7am–6pm · Emergency 24/7',
    href: null,
  },
];

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });

  const handleSubmit = () => {
    // Placeholder submit — connect to backend in production
    alert('Thanks! We\'ll call you back within 15 minutes.');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  const inputStyle: React.CSSProperties = {
    width: '100%',
    backgroundColor: 'var(--steel)',
    border: '1px solid rgba(139,144,153,0.2)',
    borderRadius: '2px',
    padding: '0.75rem 1rem',
    color: 'var(--bone)',
    fontFamily: 'var(--font-barlow)',
    fontSize: '1rem',
    outline: 'none',
    transition: 'border-color 0.2s ease',
  };

  return (
    <>
      <section
        id="contact"
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'var(--steel)',
          padding: '6rem 0',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            padding: '0 2rem',
            display: 'grid',
            gap: '4rem',
            alignItems: 'start',
          }}
          className="md:grid-cols-2"
        >
          {/* LEFT — info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                marginBottom: '0.75rem',
              }}
            >
              <div
                style={{
                  width: '2rem',
                  height: '2px',
                  backgroundColor: 'var(--ember)',
                }}
              />
              <span
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.15em',
                  color: 'var(--ember)',
                }}
              >
                Get In Touch
              </span>
            </div>

            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.25rem' }}>
              Ready To{' '}
              <span style={{ color: 'var(--ember)' }}>Get Comfortable?</span>
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-barlow)',
                fontSize: '1rem',
                lineHeight: 1.75,
                color: 'var(--ash)',
                marginBottom: '2.5rem',
              }}
            >
              Call us directly for the fastest response, or fill out the form
              and we&apos;ll call you back within 15 minutes during business hours.
              For after-hours emergencies, we answer 24/7.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {contactItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        flexShrink: 0,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        backgroundColor: 'rgba(232,100,26,0.12)',
                        borderRadius: '2px',
                      }}
                    >
                      <Icon size={18} color="var(--ember)" />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-barlow-condensed)',
                          fontWeight: 600,
                          fontSize: '0.78rem',
                          textTransform: 'uppercase',
                          letterSpacing: '0.1em',
                          color: 'var(--ash)',
                          marginBottom: '2px',
                        }}
                      >
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          style={{
                            fontFamily: 'var(--font-barlow)',
                            fontSize: '1rem',
                            color: 'var(--bone)',
                            textDecoration: 'none',
                            transition: 'color 0.2s ease',
                          }}
                          onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ember)')}
                          onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--bone)')}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <span
                          style={{
                            fontFamily: 'var(--font-barlow)',
                            fontSize: '1rem',
                            color: 'var(--bone)',
                          }}
                        >
                          {item.value}
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT — form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={{
              backgroundColor: 'var(--steel-mid)',
              border: '1px solid rgba(232,100,26,0.2)',
              borderRadius: '2px',
              padding: '2.5rem',
            }}
          >
            <h3
              style={{
                fontSize: '1.75rem',
                marginBottom: '0.4rem',
                color: 'var(--white)',
              }}
            >
              Request Service
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-barlow)',
                fontSize: '0.9rem',
                color: 'var(--ash)',
                marginBottom: '2rem',
              }}
            >
              We&apos;ll call you back within 15 minutes.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ash)',
                    marginBottom: '0.4rem',
                  }}
                >
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Jane Smith"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ember)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(139,144,153,0.2)')}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ash)',
                    marginBottom: '0.4rem',
                  }}
                >
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(831) 555-0000"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ember)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(139,144,153,0.2)')}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ash)',
                    marginBottom: '0.4rem',
                  }}
                >
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="jane@example.com"
                  style={inputStyle}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ember)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(139,144,153,0.2)')}
                />
              </div>

              <div>
                <label
                  style={{
                    display: 'block',
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 600,
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ash)',
                    marginBottom: '0.4rem',
                  }}
                >
                  What Do You Need?
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="AC repair, new furnace install, maintenance plan..."
                  rows={3}
                  style={{
                    ...inputStyle,
                    resize: 'vertical',
                    minHeight: '80px',
                  }}
                  onFocus={(e) => (e.target.style.borderColor = 'var(--ember)')}
                  onBlur={(e) => (e.target.style.borderColor = 'rgba(139,144,153,0.2)')}
                />
              </div>

              <div
                onClick={handleSubmit}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: 'var(--ember)',
                  color: 'var(--white)',
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 700,
                  fontSize: '1.1rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  padding: '0.9rem',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s ease',
                  marginTop: '0.5rem',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--ember-glow)')}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--ember)')}
              >
                Request Service Call →
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer
        style={{
          position: 'relative',
          zIndex: 1,
          backgroundColor: 'var(--steel)',
          borderTop: '1px solid rgba(232,100,26,0.25)',
          padding: '3rem 2rem',
        }}
      >
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          {/* Logo */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-barlow-condensed)',
                fontWeight: 900,
                fontSize: '1.2rem',
                textTransform: 'uppercase',
                letterSpacing: '0.02em',
                color: 'var(--white)',
              }}
            >
              Summit <span style={{ color: 'var(--ember)' }}>Heating</span> &amp; Cooling
            </div>
            <div
              style={{
                fontFamily: 'var(--font-barlow)',
                fontSize: '0.78rem',
                color: 'var(--ash)',
                marginTop: '2px',
              }}
            >
              Lic# 988233 · Santa Cruz County, CA
            </div>
          </div>

          {/* Nav links */}
          <nav style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            {['Services', 'About', 'Reviews', 'Contact'].map((label) => (
              <a
                key={label}
                href={`#${label.toLowerCase()}`}
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: 'var(--ash)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--ember)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--ash)')}
              >
                {label}
              </a>
            ))}
          </nav>

          {/* Copyright */}
          <div
            style={{
              fontFamily: 'var(--font-barlow)',
              fontSize: '0.8rem',
              color: 'var(--ash)',
            }}
          >
            © 2025 Summit Heating &amp; Cooling. All rights reserved.
          </div>
        </div>
      </footer>
    </>
  );
}
