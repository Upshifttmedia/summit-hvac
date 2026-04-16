'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: 'Karen M.',
    location: 'Scotts Valley',
    quote:
      'Our furnace went out in December and Summit had a new unit installed the same week we called. The tech was professional, clean, and walked us through everything. Five stars without hesitation.',
  },
  {
    name: 'David R.',
    location: 'Santa Cruz',
    quote:
      'AC died during last year\'s heat wave. Summit showed up in three hours, diagnosed the problem fast, and the price was fair. Most companies were quoting two weeks. These guys actually showed up.',
  },
  {
    name: 'Melissa T.',
    location: 'Capitola',
    quote:
      'I use Summit for two rental properties. Their maintenance plan has saved me from major breakdowns twice now. Preventive service is worth every penny — highly recommend.',
  },
  {
    name: 'Rob S.',
    location: 'Aptos',
    quote:
      'Called at 11pm on a Saturday for an emergency and someone actually answered and showed up. That kind of service is rare. Summit has earned a customer for life.',
  },
];

function StarRow() {
  return (
    <div style={{ display: 'flex', gap: '3px' }}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} size={16} fill="var(--ember)" color="var(--ember)" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="reviews"
      style={{
        position: 'relative',
        zIndex: 1,
        backgroundColor: 'var(--steel-mid)',
        padding: '6rem 0',
        overflow: 'hidden',
      }}
    >
      {/* Decorative star watermark */}
      <div
        style={{
          position: 'absolute',
          top: '-2rem',
          right: '-2rem',
          fontFamily: 'var(--font-barlow-condensed)',
          fontSize: '20rem',
          color: 'var(--white)',
          opacity: 0.03,
          lineHeight: 1,
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      >
        ★
      </div>

      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '0 2rem',
        }}
      >
        {/* Header row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '4rem',
            gap: '2rem',
            flexWrap: 'wrap',
          }}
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
                Customer Reviews
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
              What Our Customers Say
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ textAlign: 'right', flexShrink: 0 }}
          >
            <div
              style={{
                fontFamily: 'var(--font-barlow-condensed)',
                fontWeight: 900,
                fontSize: '4rem',
                color: 'var(--ember)',
                lineHeight: 1,
                marginBottom: '0.25rem',
              }}
            >
              4.9
            </div>
            <StarRow />
            <div
              style={{
                fontFamily: 'var(--font-barlow)',
                fontSize: '0.85rem',
                color: 'var(--ash)',
                marginTop: '0.25rem',
              }}
            >
              200+ Google Reviews
            </div>
          </motion.div>
        </div>

        {/* Review cards grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                backgroundColor: 'var(--steel)',
                border: '1px solid rgba(232,100,26,0.1)',
                borderRadius: '2px',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              <StarRow />
              <p
                style={{
                  fontFamily: 'var(--font-barlow)',
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: 'var(--bone)',
                  fontStyle: 'italic',
                  flex: 1,
                }}
              >
                &ldquo;{review.quote}&rdquo;
              </p>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-barlow-condensed)',
                    fontWeight: 700,
                    fontSize: '1rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: 'var(--white)',
                  }}
                >
                  {review.name}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-barlow)',
                    fontSize: '0.8rem',
                    color: 'var(--ash)',
                    marginTop: '2px',
                  }}
                >
                  {review.location}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
