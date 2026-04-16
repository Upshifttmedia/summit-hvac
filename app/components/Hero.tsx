'use client';

import Image from 'next/image';
import { motion, type Transition } from 'framer-motion';
import { Phone, ChevronDown } from 'lucide-react';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' } as Transition,
});

const trustItems = [
  { value: '4.9 Stars', label: 'Google Rating' },
  { value: 'Lic #988233', label: 'CSLB Licensed' },
  { value: '24/7', label: 'Emergency Service' },
  { value: '50+ Years', label: 'In Business' },
];

export default function Hero() {
  return (
    <section
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        overflow: 'hidden',
      }}
    >
      {/* LEFT HALF — text content */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          backgroundColor: 'var(--steel)',
          padding: '8rem 2rem 4rem',
        }}
        className="md:w-1/2 md:pl-[max(2rem,calc((100vw-1400px)/2+2rem))] md:pr-8"
      >
        {/* Ember radial glow */}
        <div
          style={{
            position: 'absolute',
            top: '30%',
            left: '-5%',
            width: '60%',
            height: '60%',
            background: 'radial-gradient(ellipse at center, rgba(232,100,26,0.08) 0%, transparent 70%)',
            pointerEvents: 'none',
          }}
        />

        {/* Giant HVAC watermark */}
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 900,
            fontSize: '20vw',
            textTransform: 'uppercase',
            color: 'var(--white)',
            opacity: 0.02,
            pointerEvents: 'none',
            whiteSpace: 'nowrap',
            userSelect: 'none',
          }}
          className="hidden md:block"
        >
          HVAC
        </div>

        <div style={{ position: 'relative', maxWidth: '600px', width: '100%' }}>
          {/* Section label */}
          <motion.div
            {...fadeUp(0)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            <div
              style={{
                width: '2rem',
                height: '2px',
                backgroundColor: 'var(--ember)',
                flexShrink: 0,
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
              Santa Cruz County&apos;s Most Trusted
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            {...fadeUp(0.1)}
            style={{
              fontSize: 'clamp(3.5rem, 9vw, 8rem)',
              marginBottom: '1.5rem',
              color: 'var(--white)',
            }}
          >
            We Keep Your Home{' '}
            <span style={{ color: 'var(--ember)' }}>Comfortable.</span>{' '}
            Year-Round.
          </motion.h1>

          {/* Subtext */}
          <motion.p
            {...fadeUp(0.2)}
            style={{
              fontFamily: 'var(--font-barlow)',
              fontSize: '1.1rem',
              lineHeight: 1.7,
              color: 'var(--ash)',
              marginBottom: '2.5rem',
              maxWidth: '480px',
            }}
          >
            Licensed &amp; insured HVAC professionals serving Santa Cruz County.
            Available 24/7 for emergencies — from routine tune-ups to full system
            replacements, we do it right the first time.
          </motion.p>

          {/* CTAs */}
          <motion.div
            {...fadeUp(0.3)}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}
          >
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
                padding: '0.85rem 1.75rem',
                borderRadius: '2px',
                textDecoration: 'none',
                transition: 'background-color 0.2s ease',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--ember-glow)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--ember)')}
            >
              <Phone size={18} />
              Call (831) 425-9125
            </a>
            <a
              href="#demo"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: 'transparent',
                color: 'var(--white)',
                fontFamily: 'var(--font-barlow-condensed)',
                fontWeight: 700,
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                padding: '0.85rem 1.75rem',
                borderRadius: '2px',
                textDecoration: 'none',
                border: '1px solid rgba(232,100,26,0.4)',
                transition: 'border-color 0.2s ease, color 0.2s ease',
                flexShrink: 0,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--ember)';
                e.currentTarget.style.color = 'var(--ember)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(232,100,26,0.4)';
                e.currentTarget.style.color = 'var(--white)';
              }}
            >
              Hear Our AI Receptionist →
            </a>
          </motion.div>

          {/* Trust bar */}
          <motion.div
            {...fadeUp(0.4)}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0',
            }}
          >
            {trustItems.map((item, i) => (
              <div
                key={item.value}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  padding: '0.5rem 1.25rem',
                  borderLeft: i === 0 ? 'none' : '1px solid rgba(139,144,153,0.2)',
                  paddingLeft: i === 0 ? '0' : '1.25rem',
                }}
              >
                <span
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 700,
                    fontSize: '1rem',
                    color: 'var(--white)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {item.value}
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-barlow)',
                    fontSize: '0.75rem',
                    color: 'var(--ash)',
                    marginTop: '1px',
                  }}
                >
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* RIGHT HALF — image (desktop only) */}
      <div
        className="hidden md:block"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '55%',
          overflow: 'hidden',
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1400&q=80"
          alt="HVAC technician working in a home"
          fill
          priority
          style={{
            objectFit: 'cover',
            objectPosition: 'center',
            filter: 'brightness(0.7) sepia(0.1) saturate(1.2)',
          }}
          sizes="55vw"
        />
        {/* Gradient overlay — fades image into left side */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(to right, #0D1117 0%, rgba(13,17,23,0.3) 100%)',
          }}
        />
        {/* Ember tint overlay */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(232,100,26,0.06)',
          }}
        />
      </div>

      {/* Mobile full-bleed image */}
      <div
        className="block md:hidden"
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 0,
          overflow: 'hidden',
        }}
      >
        <Image
          src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=1400&q=80"
          alt="HVAC technician working in a home"
          fill
          priority
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          sizes="100vw"
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'rgba(13,17,23,0.88)',
          }}
        />
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        style={{
          position: 'absolute',
          bottom: '2rem',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.25rem',
        }}
        className="hidden md:flex"
      >
        <span
          style={{
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 600,
            fontSize: '0.7rem',
            textTransform: 'uppercase',
            letterSpacing: '0.15em',
            color: 'var(--ash)',
          }}
        >
          Scroll
        </span>
        <div className="scroll-bounce">
          <ChevronDown size={18} color="var(--ash)" />
        </div>
      </motion.div>
    </section>
  );
}
