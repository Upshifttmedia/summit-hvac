import type { Metadata } from 'next';
import Link from 'next/link';
import VoiceDemo from '../components/VoiceDemo';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Hear Maya | Summit Heating & Cooling AI Receptionist',
  description:
    'Listen to Maya, the AI receptionist that answers every call for Summit Heating & Cooling 24/7. Book appointments, handle emergencies, never miss a service call.',
};

export default function DemoPage() {
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #0D1117 0%, #1a0e08 50%, #0D1117 100%)',
        borderTop: '3px solid var(--ember)',
        borderBottom: '3px solid var(--ember)',
        position: 'relative',
      }}
    >
      {/* Back link */}
      <div
        style={{
          position: 'absolute',
          top: '1.5rem',
          left: '2rem',
          zIndex: 10,
        }}
      >
        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.4rem',
            fontFamily: 'var(--font-barlow-condensed)',
            fontWeight: 600,
            fontSize: '0.85rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            color: 'var(--ash)',
            textDecoration: 'none',
            transition: 'color 0.2s ease',
          }}
        >
          <ArrowLeft size={14} />
          Back to Summit Heating
        </Link>
      </div>

      {/* Demo section fills the page */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <VoiceDemo />
      </div>
    </div>
  );
}
