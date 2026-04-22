'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkle, Mic, ArrowUp } from '@/components/ui/icons';
import { Pill } from '@/components/ui/primitives';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const PROMPTS = [
  "What GLP-1 is right for me?",
  "Pill vs injection — what's better?",
  "Explain my lab results in plain English",
  "I'm losing my hair. What works?",
  "How does Clyne compare to LillyDirect?",
  "Is oral semaglutide safe with my meds?",
];

const CHIPS = ['Weight loss', 'GLP-1 pills', 'Hair', 'Sexual wellness', 'Longevity'];
const TRUST = ['HIPAA COMPLIANT', 'SAME-DAY RX', '24/7 PROVIDERS', 'FSA & HSA', 'FREE SHIPPING', 'US-LICENSED PHARMACY'];

export function HeroSearch({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  const [ph, setPh] = useState(0);
  const [q, setQ] = useState('');
  const [focus, setFocus] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (focus) return;
    const t = setInterval(() => setPh(p => (p + 1) % PROMPTS.length), 2800);
    return () => clearInterval(t);
  }, [focus]);

  const submit = (query: string) => {
    if (query) router.push(`/chat?q=${encodeURIComponent(query)}`);
  };

  return (
    <section style={{ padding: '72px 28px 48px', position: 'relative', overflow: 'hidden' }}>
      {/* ambient gradient */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 900px 500px at 50% -10%, ${accent}22, transparent 60%)`,
      }} />
      <div style={{ maxWidth: 1120, margin: '0 auto', position: 'relative' }}>
        {/* eyebrow */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 22 }}>
          <Pill tone="line" style={{ background: C.paper }}>
            <Sparkle size={12} style={{ color: accent }} />
            <span>Clyne AI · Clinician-reviewed</span>
          </Pill>
        </div>

        <h1 style={{
          fontFamily: FONT.sans,
          fontWeight: 500,
          letterSpacing: '-0.04em',
          fontSize: 'clamp(56px, 7.2vw, 104px)',
          lineHeight: 0.95,
          color: C.ink,
          textAlign: 'center',
          textWrap: 'balance' as 'balance',
        }}>
          A smarter way to<br />
          <span style={{ fontStyle: 'italic', fontWeight: 400, color: accent }}>get better.</span>
        </h1>

        <p style={{
          fontFamily: FONT.sans,
          fontSize: 19,
          lineHeight: 1.45,
          color: C.ink60,
          textAlign: 'center',
          maxWidth: 620,
          margin: '24px auto 0',
        }}>
          Describe what you want to solve. Clyne AI pairs you with the right treatment,
          routes you to a real physician, and ships it from a licensed pharmacy.
        </p>

        {/* Search box */}
        <form onSubmit={e => { e.preventDefault(); submit(q); }}
          style={{ marginTop: 44, maxWidth: 760, marginInline: 'auto' }}>
          <div style={{
            background: C.paper,
            border: `1px solid ${focus ? accent : C.ink20}`,
            boxShadow: focus
              ? `0 0 0 4px ${accent}22, 0 20px 40px -24px rgba(11,16,16,0.12)`
              : '0 20px 40px -24px rgba(11,16,16,0.12)',
            transition: 'all 0.18s ease',
            borderRadius: 20,
            padding: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 10px' }}>
              <Sparkle size={18} style={{ color: accent, flexShrink: 0 }} />
              <div style={{ flex: 1, position: 'relative' }}>
                <input
                  value={q}
                  onChange={e => setQ(e.target.value)}
                  onFocus={() => setFocus(true)}
                  onBlur={() => setFocus(false)}
                  placeholder=" "
                  style={{
                    width: '100%', border: 'none', outline: 'none', background: 'transparent',
                    fontFamily: FONT.sans, fontSize: 18, color: C.ink, letterSpacing: '-0.01em',
                  }}
                />
                {!q && (
                  <div key={ph} style={{
                    position: 'absolute', top: 0, left: 0, pointerEvents: 'none',
                    fontFamily: FONT.sans, fontSize: 18, color: C.ink40, letterSpacing: '-0.01em',
                    animation: 'fadeSlide 0.35s ease',
                  }}>
                    {PROMPTS[ph]}
                  </div>
                )}
              </div>
              <button type="button" style={{
                width: 34, height: 34, border: `1px solid ${C.ink08}`, background: 'transparent',
                borderRadius: 999, cursor: 'pointer', color: C.ink60,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Mic size={16} />
              </button>
              <button type="submit" style={{
                width: 40, height: 40, border: 'none', background: C.ink,
                borderRadius: 999, cursor: 'pointer', color: C.paper,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <ArrowUp size={18} />
              </button>
            </div>

            {/* chips row */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '0 4px', borderTop: `1px solid ${C.ink04}`, paddingTop: 12,
            }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                {CHIPS.map(c => (
                  <button key={c} type="button" onClick={() => submit(c)} style={{
                    padding: '5px 11px', borderRadius: 999, border: `1px solid ${C.ink08}`,
                    background: C.bone, color: C.ink80, fontFamily: FONT.sans, fontSize: 12,
                    cursor: 'pointer',
                  }}>
                    {c}
                  </button>
                ))}
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink40, letterSpacing: '0.08em' }}>
                ⏎ TO ASK
              </div>
            </div>
          </div>
        </form>

        {/* Trust strip */}
        <div style={{
          marginTop: 56,
          display: 'flex',
          justifyContent: 'center',
          gap: 28,
          flexWrap: 'wrap',
          color: C.ink40,
        }}>
          {TRUST.map((t, i) => (
            <span key={t} style={{ display: 'inline-flex', alignItems: 'center', gap: 28 }}>
              <span style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em' }}>{t}</span>
              {i < TRUST.length - 1 && <span style={{ opacity: 0.5 }}>·</span>}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
