import Link from 'next/link';
import { MonoLabel } from '@/components/ui/primitives';
import { Arrow } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ITEMS = [
  { id: 'weight-loss', title: 'Weight loss', sub: 'GLP-1 pills & injectables', from: '$149/mo', tag: 'MOST POPULAR', size: 'lg' },
  { id: 'hair', title: 'Hair', sub: 'Regrow in 90 days', from: '$22/mo' },
  { id: 'sexual-wellness', title: 'Sexual wellness', sub: 'ED, libido, climax', from: '$12/mo' },
  { id: 'longevity', title: 'Longevity', sub: 'NAD+, peptides, metabolic', from: '$89/mo' },
  { id: 'sleep', title: 'Sleep & mood', sub: 'Soon', from: 'Waitlist', soon: true },
];

export function Treatments({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  return (
    <section style={{ padding: '80px 28px' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        {/* Section header */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'end' }}>
          <MonoLabel>01 — Treatments</MonoLabel>
          <div>
            <h2 style={{
              fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.03em',
              fontSize: 'clamp(40px, 4.6vw, 64px)', lineHeight: 1, color: C.ink,
            }}>
              Five categories. One care team.
            </h2>
            <p style={{ fontFamily: FONT.sans, fontSize: 18, color: C.ink60, marginTop: 14, maxWidth: 560, lineHeight: 1.5 }}>
              Every Clyne treatment is prescribed by a US-licensed physician and dispensed by our partner pharmacies.
            </p>
          </div>
        </div>

        {/* Bento grid */}
        <div style={{
          marginTop: 48,
          display: 'grid',
          gridTemplateColumns: 'repeat(6, 1fr)',
          gridAutoRows: 220,
          gap: 12,
        }}>
          {ITEMS.map((item, i) => {
            const lg = item.size === 'lg';
            const span = lg ? 'span 3' : (i === 1 ? 'span 3' : 'span 2');
            const rowSpan = lg ? 'span 2' : 'span 1';

            return (
              <Link key={item.id} href={`/categories/${item.id}`} style={{
                gridColumn: span,
                gridRow: rowSpan,
                position: 'relative',
                overflow: 'hidden',
                background: lg ? C.ink : C.bone,
                color: lg ? C.paper : C.ink,
                border: `1px solid ${lg ? 'rgba(255,255,255,0.08)' : C.ink08}`,
                padding: 22,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                cursor: 'pointer',
                textDecoration: 'none',
              }}>
                {item.tag && (
                  <div style={{ position: 'absolute', top: 16, right: 16 }}>
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      padding: '5px 10px', borderRadius: 999,
                      background: lg ? 'rgba(255,255,255,0.06)' : C.tealMist,
                      color: lg ? C.darkInk : C.tealDeep,
                      border: lg ? `1px solid ${C.darkLine2}` : `1px solid ${C.teal}30`,
                      fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.02em',
                    }}>
                      {item.tag}
                    </span>
                  </div>
                )}

                <div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: lg ? 'rgba(255,255,255,0.5)' : C.ink40 }}>
                    {item.from}
                  </div>
                </div>

                {lg && (
                  <div style={{
                    position: 'absolute', right: -30, top: 20, bottom: 20, width: '45%',
                    background: `repeating-linear-gradient(135deg, rgba(47,164,160,0.15) 0 12px, rgba(255,255,255,0.04) 12px 13px)`,
                    border: `1px solid rgba(255,255,255,0.06)`,
                  }} />
                )}

                <div style={{ position: 'relative' }}>
                  <h3 style={{
                    fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.03em',
                    fontSize: lg ? 48 : 32, lineHeight: 1, margin: 0,
                  }}>
                    {item.title}
                  </h3>
                  <div style={{
                    marginTop: 6,
                    fontFamily: FONT.sans, fontSize: lg ? 17 : 14,
                    color: lg ? 'rgba(255,255,255,0.65)' : C.ink60,
                  }}>
                    {item.sub}
                  </div>
                  <div style={{
                    marginTop: lg ? 18 : 12,
                    display: 'inline-flex', alignItems: 'center', gap: 8,
                    color: lg ? C.paper : C.ink,
                  }}>
                    <span style={{ fontFamily: FONT.sans, fontSize: 13, fontWeight: 500 }}>
                      {item.soon ? 'Join waitlist' : 'Start now'}
                    </span>
                    <Arrow size={14} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
