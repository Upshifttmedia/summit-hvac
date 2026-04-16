'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mic, Phone, PhoneCall, Play, Pause } from 'lucide-react';

export default function VoiceDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(() => {
        // No audio file yet — silently ignore
      });
      setIsPlaying(true);
    }
  };

  const handleEnded = () => setIsPlaying(false);

  return (
    <section
      id="demo"
      style={{
        position: 'relative',
        zIndex: 1,
        background: 'linear-gradient(135deg, #0D1117 0%, #1a0e08 50%, #0D1117 100%)',
        borderTop: '1px solid rgba(232,100,26,0.35)',
        borderBottom: '1px solid rgba(232,100,26,0.35)',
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
          alignItems: 'center',
        }}
        className="md:grid-cols-2"
      >
        {/* LEFT — copy */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
              AI-Powered Reception
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              marginBottom: '1.25rem',
            }}
          >
            Never Miss Another{' '}
            <span style={{ color: 'var(--ember)' }}>Service Call.</span>
          </h2>

          <p
            style={{
              fontFamily: 'var(--font-barlow)',
              fontSize: '1.05rem',
              lineHeight: 1.75,
              color: 'var(--ash)',
              marginBottom: '2rem',
            }}
          >
            Maya is our AI receptionist — she answers every incoming call in
            under 2 seconds, books appointments directly into your calendar, and
            sends SMS confirmations automatically. She works 24/7 including
            holidays and never puts a caller on hold.
          </p>

          {/* Bullet points */}
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2.5rem' }}>
            {[
              'Answers calls in under 2 seconds',
              'Books jobs directly into your calendar',
              'Sends SMS confirmations automatically',
              'Handles after-hours emergencies',
              'Never calls in sick or puts callers on hold',
            ].map((point) => (
              <li
                key={point}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  fontFamily: 'var(--font-barlow)',
                  fontSize: '1rem',
                  color: 'var(--bone)',
                }}
              >
                <div
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--ember)',
                    flexShrink: 0,
                  }}
                />
                {point}
              </li>
            ))}
          </ul>

          <a
            href="tel:8314259125"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: 'var(--ember)',
              fontFamily: 'var(--font-barlow-condensed)',
              fontWeight: 700,
              fontSize: '1.1rem',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              padding: '0.85rem 1.75rem',
              border: '1px solid rgba(232,100,26,0.4)',
              borderRadius: '2px',
              textDecoration: 'none',
              transition: 'border-color 0.2s ease, background-color 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--ember)';
              e.currentTarget.style.backgroundColor = 'rgba(232,100,26,0.08)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'rgba(232,100,26,0.4)';
              e.currentTarget.style.backgroundColor = 'transparent';
            }}
          >
            <PhoneCall size={18} />
            Call &amp; Talk To Maya Live → (831) 425-9125
          </a>
        </motion.div>

        {/* RIGHT — Audio player card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div
            style={{
              backgroundColor: 'var(--steel-mid)',
              border: '1px solid rgba(232,100,26,0.2)',
              borderRadius: '2px',
              overflow: 'hidden',
            }}
          >
            {/* Header bar */}
            <div
              style={{
                backgroundColor: 'var(--steel)',
                padding: '1rem 1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid rgba(232,100,26,0.15)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div
                  className="pulse-ember"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    backgroundColor: 'var(--ember)',
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--white)',
                  }}
                >
                  Maya — AI Receptionist
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.12em',
                  color: 'var(--ember)',
                  border: '1px solid rgba(232,100,26,0.3)',
                  padding: '2px 8px',
                  borderRadius: '2px',
                }}
              >
                Live 24/7
              </span>
            </div>

            {/* Player body */}
            <div style={{ padding: '2rem 1.5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
              {/* Avatar */}
              <div
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--ember) 0%, #7a1e00 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 0 30px rgba(232,100,26,0.4)',
                }}
              >
                <Mic size={32} color="white" />
              </div>

              {/* Title */}
              <div style={{ textAlign: 'center' }}>
                <h3
                  style={{
                    fontSize: '1.5rem',
                    marginBottom: '0.4rem',
                    color: 'var(--white)',
                  }}
                >
                  Hear a Sample Call
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-barlow)',
                    fontSize: '0.9rem',
                    color: 'var(--ash)',
                    lineHeight: 1.6,
                  }}
                >
                  Listen to Maya book a real HVAC appointment — just like your
                  customers experience it.
                </p>
              </div>

              {/* Waveform */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  height: '32px',
                }}
              >
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className={isPlaying ? 'wave-bar' : ''}
                    style={{
                      width: '4px',
                      height: isPlaying ? undefined : '4px',
                      backgroundColor: isPlaying
                        ? 'var(--ember)'
                        : 'rgba(232,100,26,0.3)',
                      borderRadius: '2px',
                      transition: 'background-color 0.3s ease',
                    }}
                  />
                ))}
              </div>

              {/* Hidden audio element */}
              <audio
                ref={audioRef}
                src="/maya-demo.mp3"
                onEnded={handleEnded}
                preload="none"
              />

              {/* Play/Pause button */}
              <button
                onClick={togglePlay}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.6rem',
                  padding: '0.9rem',
                  borderRadius: '2px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  transition: 'all 0.2s ease',
                  ...(isPlaying
                    ? {
                        backgroundColor: 'transparent',
                        border: '1px solid var(--ember)',
                        color: 'var(--ember)',
                      }
                    : {
                        backgroundColor: 'var(--ember)',
                        border: '1px solid var(--ember)',
                        color: 'var(--white)',
                      }),
                }}
                onMouseEnter={(e) => {
                  if (!isPlaying) e.currentTarget.style.backgroundColor = 'var(--ember-glow)';
                }}
                onMouseLeave={(e) => {
                  if (!isPlaying) e.currentTarget.style.backgroundColor = 'var(--ember)';
                }}
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                {isPlaying ? 'Pause Sample' : 'Play Sample Call'}
              </button>

              {/* Divider */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  width: '100%',
                }}
              >
                <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(139,144,153,0.2)' }} />
                <span
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--ash)',
                  }}
                >
                  Or
                </span>
                <div style={{ flex: 1, height: '1px', backgroundColor: 'rgba(139,144,153,0.2)' }} />
              </div>

              {/* Call Maya live */}
              <a
                href="tel:8314259125"
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  padding: '0.9rem',
                  border: '1px solid rgba(232,100,26,0.35)',
                  borderRadius: '2px',
                  color: 'var(--bone)',
                  fontFamily: 'var(--font-barlow-condensed)',
                  fontWeight: 700,
                  fontSize: '1.05rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  textDecoration: 'none',
                  transition: 'border-color 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--ember)';
                  e.currentTarget.style.color = 'var(--ember)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(232,100,26,0.35)';
                  e.currentTarget.style.color = 'var(--bone)';
                }}
              >
                <Phone size={16} />
                Call Maya Live: (831) 425-9125
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
