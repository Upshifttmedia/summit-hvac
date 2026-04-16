'use client';

import { motion } from 'framer-motion';
import {
  Snowflake,
  Flame,
  Wrench,
  Wind,
  ClipboardCheck,
  Building2,
} from 'lucide-react';

const services = [
  {
    number: '01',
    icon: Snowflake,
    title: 'AC Installation',
    description:
      'New central air conditioning systems installed with precision. We size your unit correctly the first time for maximum efficiency and comfort.',
  },
  {
    number: '02',
    icon: Flame,
    title: 'Heating Systems',
    description:
      'Furnaces, heat pumps, and ductless mini-split installs. Keep your family warm through every Santa Cruz County winter.',
  },
  {
    number: '03',
    icon: Wrench,
    title: 'AC & Heat Repair',
    description:
      'Fast, reliable repairs for all brands and models. Our techs carry the most common parts so most repairs are done same-day.',
  },
  {
    number: '04',
    icon: Wind,
    title: 'Indoor Air Quality',
    description:
      'Air purifiers, UV systems, humidity control, and HEPA filtration. Breathe cleaner, healthier air in your home or business.',
  },
  {
    number: '05',
    icon: ClipboardCheck,
    title: 'Maintenance Plans',
    description:
      'Annual tune-up plans that prevent breakdowns, extend equipment life, and keep your warranty intact. Priority scheduling included.',
  },
  {
    number: '06',
    icon: Building2,
    title: 'Commercial HVAC',
    description:
      'Restaurants, offices, retail spaces, and multi-family units. Custom commercial solutions with minimal downtime and maximum uptime.',
  },
];

export default function Services() {
  return (
    <section
      id="services"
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
        }}
      >
        {/* Header */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1rem',
            marginBottom: '4rem',
          }}
          className="md:flex-row md:items-end md:justify-between"
        >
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
                What We Do
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Full-Service HVAC{' '}
              <span style={{ color: 'var(--ember)' }}>Solutions</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-barlow)',
              fontSize: '1rem',
              lineHeight: 1.7,
              color: 'var(--ash)',
              maxWidth: '400px',
              textAlign: 'right',
            }}
            className="text-left md:text-right"
          >
            From routine maintenance to full system replacements, Summit handles
            every aspect of your home and business comfort.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1px',
            backgroundColor: 'rgba(232,100,26,0.12)',
          }}
        >
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                style={{
                  position: 'relative',
                  backgroundColor: 'var(--steel-mid)',
                  padding: '2.5rem 2rem',
                  overflow: 'hidden',
                  cursor: 'default',
                  transition: 'background-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1C2230';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--steel-mid)';
                }}
              >
                {/* Faded number */}
                <div
                  style={{
                    position: 'absolute',
                    top: '1rem',
                    right: '1.25rem',
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 900,
                    fontSize: '3.5rem',
                    color: 'var(--white)',
                    opacity: 0.07,
                    lineHeight: 1,
                    userSelect: 'none',
                  }}
                >
                  {service.number}
                </div>

                {/* Icon */}
                <div
                  style={{
                    width: '48px',
                    height: '48px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(232,100,26,0.12)',
                    borderRadius: '2px',
                    marginBottom: '1.25rem',
                  }}
                >
                  <Icon size={24} color="var(--ember)" />
                </div>

                {/* Title */}
                <h3
                  style={{
                    fontSize: '1.4rem',
                    marginBottom: '0.75rem',
                    color: 'var(--white)',
                  }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: 'var(--font-barlow)',
                    fontSize: '0.95rem',
                    lineHeight: 1.65,
                    color: 'var(--ash)',
                  }}
                >
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
