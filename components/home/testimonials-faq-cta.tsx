'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Plus, ArrowRight } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const TESTIMONIALS = [
  { q: 'The AI actually read my labs. My doctor agreed with every suggestion.', n: 'Maya S.', m: 'Weight loss, 7 mo.' },
  { q: 'My Clyne AI flagged a dose escalation two days before my provider messaged me.', n: 'Dan R.', m: 'GLP-1, 4 mo.' },
  { q: 'I stopped using WebMD the day I started using Clyne.', n: 'Jules K.', m: 'Hair + longevity' },
  { q: 'Refilled my prescription by asking "do I have enough for my trip next week".', n: 'Priya V.', m: 'Member since 2025' },
];

const FAQ_ITEMS = [
  { q: 'Is Clyne AI a replacement for a doctor?', a: 'No. Clyne AI is a clinical assistant. Every prescription is written by a US-licensed physician. The AI helps you ask the right questions and explains clinical decisions in plain English.' },
  { q: 'What does membership cost?', a: "There's no membership fee. You pay only for what you're prescribed, starting at $12/mo. FSA and HSA accepted." },
  { q: 'How is my data handled?', a: 'Clyne is HIPAA-compliant. We never sell health data. Your chat history is encrypted end-to-end and available only to you and your care team.' },
  { q: 'Can I cancel anytime?', a: 'Yes. Cancel inside the dashboard in two clicks. No fees. Refunds on unshipped orders.' },
  { q: 'Which states do you serve?', a: 'All 50 states + DC. Some treatments have state-specific restrictions enforced at intake.' },
];

export function Testimonials() {
  return (
    <section style={{ padding: '96px 28px' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'end' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink60 }}>04 — Outcomes</div>
          <div>
            <h2 style={{ fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.03em', fontSize: 'clamp(40px, 4.6vw, 64px)', lineHeight: 1, color: C.ink }}>
              Patients, not users.
            </h2>
            <p style={{ fontFamily: FONT.sans, fontSize: 18, color: C.ink60, marginTop: 14, lineHeight: 1.5 }}>
              All names real, photos redacted per HIPAA.
            </p>
          </div>
        </div>
        <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: `1px solid ${C.ink08}` }}>
          {TESTIMONIALS.map((q, i) => (
            <div key={i} style={{
              padding: 28,
              borderRight: i < TESTIMONIALS.length - 1 ? `1px solid ${C.ink08}` : 'none',
              background: C.paper,
            }}>
              <div style={{ fontFamily: FONT.sans, fontSize: 20, lineHeight: 1.4, letterSpacing: '-0.01em', color: C.ink }}>
                "{q.q}"
              </div>
              <div style={{ marginTop: 24, display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: 999, background: C.sand, border: `1px solid ${C.ink08}` }} />
                <div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 13, fontWeight: 500, color: C.ink }}>{q.n}</div>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.1em', color: C.ink60, textTransform: 'uppercase' }}>{q.m}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  const [open, setOpen] = useState<number>(0);

  return (
    <section style={{ padding: '96px 28px', background: C.bone }}>
      <div style={{ maxWidth: 1000, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 64, alignItems: 'end' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink60 }}>05 — FAQ</div>
          <h2 style={{ fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.03em', fontSize: 'clamp(40px, 4.6vw, 64px)', lineHeight: 1, color: C.ink }}>
            Things we get asked.
          </h2>
        </div>
        <div style={{ marginTop: 48, borderTop: `1px solid ${C.ink20}` }}>
          {FAQ_ITEMS.map((it, i) => (
            <div key={i} onClick={() => setOpen(open === i ? -1 : i)} style={{
              padding: '22px 0', borderBottom: `1px solid ${C.ink20}`, cursor: 'pointer',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontFamily: FONT.sans, fontSize: 22, letterSpacing: '-0.02em', color: C.ink }}>{it.q}</div>
                <Plus size={18} style={{ color: C.ink60, transform: open === i ? 'rotate(45deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0 }} />
              </div>
              {open === i && (
                <div style={{ marginTop: 12, fontFamily: FONT.sans, fontSize: 16, lineHeight: 1.5, color: C.ink60, maxWidth: 720 }}>{it.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  return (
    <section style={{ padding: '120px 28px', background: C.ink, color: C.paper }}>
      <div style={{ maxWidth: 1100, margin: '0 auto', textAlign: 'center' }}>
        <h2 style={{
          fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em',
          fontSize: 'clamp(56px, 7vw, 104px)', lineHeight: 0.95, textWrap: 'balance' as 'balance',
        }}>
          Start with a <span style={{ fontStyle: 'italic', color: accent }}>question.</span>
        </h2>
        <p style={{ fontFamily: FONT.sans, fontSize: 19, color: 'rgba(255,255,255,0.6)', marginTop: 20, maxWidth: 560, marginInline: 'auto' }}>
          Free, no signup. Clyne AI will tell you if we're the right fit — and what to do if we're not.
        </p>
        <div style={{ marginTop: 36, display: 'flex', justifyContent: 'center', gap: 10 }}>
          <Link href="/chat" style={{
            padding: '16px 24px', borderRadius: 999, border: 'none',
            background: accent, color: C.dark,
            fontFamily: FONT.sans, fontSize: 16, fontWeight: 500,
            display: 'inline-flex', alignItems: 'center', gap: 10,
            textDecoration: 'none',
          }}>
            Ask Clyne AI <ArrowRight size={16} />
          </Link>
          <button style={{
            padding: '16px 24px', borderRadius: 999, border: `1px solid rgba(255,255,255,0.2)`,
            background: 'transparent', color: C.paper,
            fontFamily: FONT.sans, fontSize: 16, fontWeight: 500, cursor: 'pointer',
          }}>
            Talk to a provider
          </button>
        </div>
      </div>
    </section>
  );
}

export function PressStrip() {
  const outlets = ['TechCrunch', 'The Verge', 'Bloomberg', 'STAT News', 'WIRED', 'Fast Company'];
  return (
    <section style={{ padding: '24px 28px 40px', borderTop: `1px solid ${C.ink08}` }}>
      <div style={{
        maxWidth: 1120, margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 24,
      }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink40 }}>As featured in</div>
        {outlets.map(o => (
          <span key={o} style={{
            fontFamily: FONT.sans, fontSize: 18, color: C.ink40,
            letterSpacing: '-0.02em', fontStyle: o === 'The Verge' ? 'italic' : 'normal', fontWeight: 500,
          }}>{o}</span>
        ))}
      </div>
    </section>
  );
}
