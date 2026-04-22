import Link from 'next/link';
import { ClyneWordmark } from '@/components/ui/primitives';
import { C, FONT } from '@/lib/tokens';

const COLS = [
  { t: 'Treatments', l: ['Weight loss', 'GLP-1 pills', 'Hair', 'Sexual wellness', 'Longevity'] },
  { t: 'Platform', l: ['Clyne AI', 'Dashboard', 'Device integrations', 'Mobile app'] },
  { t: 'Company', l: ['About', 'Science', 'Press', 'Careers'] },
  { t: 'Support', l: ['Help center', 'Contact', 'HIPAA', 'Privacy'] },
];

export function Footer() {
  return (
    <footer style={{ background: C.dark, color: C.darkInk60, padding: '48px 28px' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr',
          gap: 40,
          paddingBottom: 40,
          borderBottom: `1px solid ${C.darkLine}`,
        }}>
          <div>
            <ClyneWordmark color={C.darkInk} height={26} />
            <p style={{
              fontFamily: FONT.sans,
              fontSize: 13,
              marginTop: 16,
              lineHeight: 1.5,
              maxWidth: 320,
              color: C.darkInk60,
            }}>
              Prescription telehealth, reimagined around AI-native care.
              US-licensed physicians. HIPAA-compliant. Ships to all 50 states.
            </p>
          </div>
          {COLS.map(col => (
            <div key={col.t}>
              <div style={{
                fontFamily: FONT.mono,
                fontSize: 10,
                letterSpacing: '0.14em',
                color: C.darkInk40,
                textTransform: 'uppercase',
              }}>
                {col.t}
              </div>
              <div style={{ marginTop: 14, display: 'grid', gap: 10 }}>
                {col.l.map(item => (
                  <span key={item} style={{
                    fontFamily: FONT.sans,
                    fontSize: 13,
                    color: C.darkInk,
                    cursor: 'pointer',
                  }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontFamily: FONT.mono,
          fontSize: 11,
          letterSpacing: '0.1em',
          color: C.darkInk40,
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <span>© 2026 CLYNE HEALTH, INC. — DO NO HARM.</span>
          <span>HIPAA · LEGITSCRIPT · FSA / HSA · ALL 50 STATES</span>
        </div>
      </div>
    </footer>
  );
}
