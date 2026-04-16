'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Users, Zap } from 'lucide-react';

const stats = [
  { value: '50+', label: 'Years in Business' },
  { value: '4,200+', label: 'Jobs Completed' },
  { value: '24/7', label: 'Emergency Service' },
  { value: '100%', label: 'Satisfaction Guarantee' },
];

const features = [
  {
    icon: Award,
    title: 'Licensed & Insured',
    description:
      'CSLB Lic# 988233. Fully insured with $2M liability. Every job backed by written warranty.',
  },
  {
    icon: Users,
    title: 'Local Team',
    description:
      'Every technician is background-checked, drug-tested, and a local Santa Cruz County resident.',
  },
  {
    icon: Zap,
    title: 'Fast Response',
    description:
      'Same-day service for most repairs. Emergency calls answered in under 2 hours, guaranteed.',
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{
        position: 'relative',
        zIndex: 1,
        backgroundColor: 'var(--steel)',
      }}
    >
      <div
        style={{
          display: 'grid',
          minHeight: '640px',
        }}
        className="md:grid-cols-2"
      >
        {/* LEFT — image */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{
            position: 'relative',
            overflow: 'hidden',
            minHeight: '300px',
          }}
          className="order-1 md:order-none"
        >
          <Image
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=900&q=80"
            alt="Summit Heating & Cooling team and service truck"
            fill
            style={{
              objectFit: 'cover',
              objectPosition: 'center',
            }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Ember glow border effect */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              boxShadow: 'inset 0 0 60px rgba(232,100,26,0.15)',
              pointerEvents: 'none',
            }}
          />
        </motion.div>

        {/* RIGHT — content */}
        <div
          style={{
            backgroundColor: 'var(--steel-mid)',
            padding: '4rem 2.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
          className="order-2 md:order-none md:px-12"
        >
          {/* Stats grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              marginBottom: '3rem',
              border: '1px solid rgba(232,100,26,0.15)',
            }}
          >
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                style={{
                  padding: '1.5rem',
                  borderRight: i % 2 === 0 ? '1px solid rgba(232,100,26,0.15)' : 'none',
                  borderBottom: i < 2 ? '1px solid rgba(232,100,26,0.15)' : 'none',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 900,
                    fontSize: '3rem',
                    color: 'var(--ember)',
                    lineHeight: 1,
                    marginBottom: '0.25rem',
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-barlow)',
                    fontSize: '0.85rem',
                    color: 'var(--ash)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Label + heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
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
                Our Story
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', marginBottom: '1.25rem' }}>
              Family-Owned.{' '}
              <span style={{ color: 'var(--ember)' }}>Central Coast Proud.</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <p
              style={{
                fontFamily: 'var(--font-barlow)',
                fontSize: '1rem',
                lineHeight: 1.75,
                color: 'var(--ash)',
                marginBottom: '1rem',
              }}
            >
              Summit Heating &amp; Cooling was founded over 50 years ago by the
              Hernandez family right here in Santa Cruz. What started as a one-truck
              operation has grown into the county&apos;s most trusted HVAC contractor —
              but our values haven&apos;t changed.
            </p>
            <p
              style={{
                fontFamily: 'var(--font-barlow)',
                fontSize: '1rem',
                lineHeight: 1.75,
                color: 'var(--ash)',
                marginBottom: '2rem',
              }}
            >
              Every technician on our team is CSLB licensed, background-checked, and a
              member of the local community. We show up on time, explain the work
              clearly, and back every job with a written guarantee. That&apos;s the Summit
              standard.
            </p>
          </motion.div>

          {/* Feature rows */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  style={{
                    display: 'flex',
                    gap: '1rem',
                    alignItems: 'flex-start',
                    backgroundColor: 'var(--steel)',
                    border: '1px solid rgba(232,100,26,0.12)',
                    padding: '1rem 1.25rem',
                    borderRadius: '2px',
                  }}
                >
                  <div
                    style={{
                      width: '36px',
                      height: '36px',
                      flexShrink: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      backgroundColor: 'rgba(232,100,26,0.1)',
                      borderRadius: '2px',
                    }}
                  >
                    <Icon size={18} color="var(--ember)" />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-barlow-condensed)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em',
                        color: 'var(--white)',
                        marginBottom: '2px',
                      }}
                    >
                      {feature.title}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-barlow)',
                        fontSize: '0.875rem',
                        lineHeight: 1.6,
                        color: 'var(--ash)',
                      }}
                    >
                      {feature.description}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
