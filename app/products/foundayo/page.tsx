import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Sparkle, ArrowRight, Shield } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ACCENT = DEFAULT_ACCENT;

const TRIAL_RESULTS = [
  ['15.1%', 'avg. weight loss at wk 68'],
  ['−1.2', 'HbA1c reduction'],
  ['92%', 'patients hit target dose'],
];

const HOW_IT_WORKS = [
  { n: 'Week 1-4', t: '3 mg / day', d: 'Start at low dose to minimize GI side effects.' },
  { n: 'Week 5-8', t: '7 mg / day', d: 'Standard therapeutic dose. Most patients see results.' },
  { n: 'Week 9-12', t: '14 mg / day', d: 'Maximum approved dose for maintenance.' },
  { n: 'Week 13+', t: 'Reassess', d: 'Dr. Chen reviews. Continue, taper, or switch.' },
];

const SIDE_EFFECTS = [
  { l: 'Nausea', v: '44%', d: 'Peaks day 2-4 of each escalation, resolves in 2 weeks.' },
  { l: 'Diarrhea', v: '30%', d: 'Usually mild. Small meals help.' },
  { l: 'Constipation', v: '24%', d: 'Hydration and fiber recommended.' },
  { l: 'Vomiting', v: '18%', d: 'If persistent >3 days, pause escalation.' },
];

export const metadata = {
  title: 'Foundayo™ · Oral semaglutide',
};

export default function FoundayoPage() {
  return (
    <div style={{ background: C.paper, color: C.ink }}>
      <Header />
      {/* Breadcrumb */}
      <div style={{
        padding: '18px 36px', fontFamily: FONT.mono, fontSize: 10,
        letterSpacing: '0.14em', color: C.ink40, borderBottom: `1px solid ${C.ink08}`,
      }}>
        TREATMENTS → WEIGHT LOSS → GLP-1 → FOUNDAYO
      </div>

      {/* Hero */}
      <section style={{ padding: '56px 36px 80px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, maxWidth: 1400, margin: '0 auto' }}>
        <div>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px',
            border: `1px solid ${C.ink08}`, background: C.bone,
            fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink80,
          }}>
            <span style={{ color: ACCENT }}>●</span> FDA-APPROVED · FIRST ORAL SEMAGLUTIDE
          </span>
          <h1 style={{ margin: '22px 0 0', fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em', fontSize: 'clamp(56px, 7vw, 96px)', lineHeight: 0.92, textWrap: 'balance' as 'balance' }}>
            Foundayo<sup style={{ fontSize: '0.25em', verticalAlign: 'top', color: C.ink40 }}>™</sup><br />
            <span style={{ fontStyle: 'italic', color: ACCENT, fontWeight: 400 }}>A pill.</span>
            <span style={{ color: C.ink60 }}> Not a shot.</span>
          </h1>
          <p style={{ marginTop: 26, fontFamily: FONT.sans, fontSize: 19, lineHeight: 1.5, color: C.ink60, maxWidth: 480 }}>
            Daily oral semaglutide, prescribed by Clyne physicians, delivered monthly.
            Same active molecule as Ozempic® — no needles.
          </p>

          {/* Price + CTA */}
          <div style={{ marginTop: 36, padding: 24, background: C.bone, border: `1px solid ${C.ink08}` }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
              <div style={{ fontFamily: FONT.sans, fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>$149</div>
              <div>
                <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink80 }}>per month</div>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40, marginTop: 2 }}>FSA / HSA · CANCEL ANY TIME</div>
              </div>
              <span style={{
                marginLeft: 'auto', padding: '4px 10px',
                background: `${ACCENT}20`, color: C.tealDeep,
                fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em',
              }}>
                −34% vs. RO
              </span>
            </div>
            <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
              <Link href="/intake/weight-loss" style={{
                flex: 1, padding: '16px 22px', background: C.ink, color: C.paper, border: 'none',
                fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, textAlign: 'center' as 'center',
                textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
              }}>
                Check if I qualify <ArrowRight size={15} />
              </Link>
              <Link href="/chat?q=Tell me about Foundayo" style={{
                padding: '16px 22px', background: 'transparent', color: C.ink, border: `1px solid ${C.ink20}`,
                fontFamily: FONT.sans, fontSize: 15, textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', gap: 8,
              }}>
                <Sparkle size={14} style={{ color: ACCENT }} />
                Ask Clyne AI
              </Link>
            </div>
          </div>

          <div style={{ marginTop: 24, display: 'flex', gap: 24, flexWrap: 'wrap', fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>
            <span>✓ FDA-APPROVED</span><span>✓ LEGITSCRIPT</span><span>✓ HIPAA</span><span>✓ 50-STATE LIC.</span>
          </div>
        </div>

        {/* Product visual */}
        <div style={{
          aspectRatio: '4/5',
          background: `linear-gradient(160deg, ${C.tealMist}, ${C.sand})`,
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: `repeating-linear-gradient(135deg, transparent 0 60px, rgba(47,164,160,0.06) 60px 61px)`,
          }} />
          {/* Pill bottle */}
          <div style={{
            position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
            width: 200, height: 300, background: C.paper, border: `1px solid ${C.ink08}`,
            borderRadius: '18px 18px 10px 10px',
            boxShadow: '0 40px 60px -20px rgba(0,0,0,0.2)',
            display: 'flex', flexDirection: 'column',
          }}>
            <div style={{ height: 68, background: ACCENT, borderRadius: '18px 18px 0 0' }} />
            <div style={{ flex: 1, padding: 22, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.2em', color: C.ink40 }}>RX · 30 CT</div>
              <div style={{ marginTop: 8, fontFamily: FONT.sans, fontSize: 26, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink }}>
                foundayo<sup style={{ fontSize: 9 }}>™</sup>
              </div>
              <div style={{ marginTop: 4, fontFamily: FONT.sans, fontSize: 11, color: C.ink60 }}>oral semaglutide</div>
              <div style={{ marginTop: 16, width: '100%', height: 1, background: C.ink08 }} />
              <div style={{ marginTop: 16, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>
                7 MG · DAILY
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trial results */}
      <section style={{ padding: '80px 36px', background: C.bone }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>
            TRIAL RESULTS · PIONEER 4 (N=711)
          </div>
          <h2 style={{
            margin: '14px 0 0', fontFamily: FONT.sans, fontWeight: 500,
            letterSpacing: '-0.035em', fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1, maxWidth: 800,
          }}>
            Real evidence. <span style={{ fontStyle: 'italic', color: ACCENT }}>Not vibes.</span>
          </h2>
          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
            {TRIAL_RESULTS.map(([v, l]) => (
              <div key={l} style={{ border: `1px solid ${C.ink20}`, padding: 24, background: C.paper }}>
                <div style={{ fontFamily: FONT.sans, fontSize: 72, fontWeight: 500, letterSpacing: '-0.04em', color: C.ink, lineHeight: 0.9 }}>{v}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink60, marginTop: 12, lineHeight: 1.45 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Titration schedule */}
      <section style={{ padding: '80px 36px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>
            How titration works
          </div>
          <h2 style={{
            margin: '14px 0 0', fontFamily: FONT.sans, fontWeight: 500,
            letterSpacing: '-0.035em', fontSize: 'clamp(40px, 4.5vw, 56px)', lineHeight: 1.05,
          }}>
            Step up gradually.<br /><span style={{ color: C.ink60 }}>Your gut will thank you.</span>
          </h2>
          <div style={{ marginTop: 40, border: `1px solid ${C.ink08}` }}>
            {HOW_IT_WORKS.map((s, i) => (
              <div key={s.n} style={{
                display: 'grid', gridTemplateColumns: '140px 180px 1fr 120px', padding: '24px 28px',
                borderTop: i === 0 ? 'none' : `1px solid ${C.ink08}`, alignItems: 'center', gap: 20,
              }}>
                <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>{s.n}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink }}>{s.t}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 15, color: C.ink60, lineHeight: 1.55 }}>{s.d}</div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{
                    fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em',
                    color: i < 2 ? ACCENT : C.ink40,
                  }}>
                    {i === 0 ? 'START' : i < 2 ? 'ACTIVE' : 'REVIEW'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Side effects — transparent */}
      <section style={{ padding: '80px 36px', background: C.dark, color: C.paper }}>
        <div style={{ maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: ACCENT, textTransform: 'uppercase' }}>
            Side effects · no spin
          </div>
          <h2 style={{
            margin: '14px 0 0', fontFamily: FONT.sans, fontWeight: 500,
            letterSpacing: '-0.04em', fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1,
          }}>
            GLP-1s work because <span style={{ fontStyle: 'italic', color: ACCENT }}>they slow your gut.</span>
            <span style={{ color: 'rgba(255,255,255,0.55)' }}> That's also why side effects happen.</span>
          </h2>
          <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {SIDE_EFFECTS.map(e => (
              <div key={e.l} style={{ padding: 20, border: `1px solid ${C.darkLine}` }}>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.5)' }}>
                  {e.l.toUpperCase()}
                </div>
                <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', color: C.paper, marginTop: 6 }}>
                  {e.v}
                </div>
                <div style={{ fontFamily: FONT.sans, fontSize: 13, color: 'rgba(255,255,255,0.6)', marginTop: 10, lineHeight: 1.5 }}>
                  {e.d}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section style={{ padding: '80px 36px', textAlign: 'center' }}>
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <h2 style={{ fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em', fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1, textWrap: 'balance' as 'balance' }}>
            See if Foundayo is right for you.
          </h2>
          <p style={{ fontFamily: FONT.sans, fontSize: 18, color: C.ink60, marginTop: 18, lineHeight: 1.5 }}>
            Free 4-minute assessment. Physician review in under 2 hours.
          </p>
          <Link href="/intake/weight-loss" style={{
            marginTop: 32, display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '16px 28px', background: C.ink, color: C.paper, textDecoration: 'none',
            fontFamily: FONT.sans, fontSize: 16, fontWeight: 500,
          }}>
            Start free assessment <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
