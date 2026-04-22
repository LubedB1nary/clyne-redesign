import Link from 'next/link';
import { Sparkle, ArrowRight } from '@/components/ui/icons';
import { Pill } from '@/components/ui/primitives';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const AI_FEATURES = [
  { k: 'SYMPTOM RADAR', v: 'Charts severity across 8 dimensions, week over week.' },
  { k: 'DOSE COACH', v: 'Flags escalation timing and interaction risk.' },
  { k: 'LAB TRANSLATOR', v: 'Explains HbA1c, CMP, and lipid panels in plain English.' },
  { k: 'AGENTIC ACTIONS', v: 'Books visits, refills Rx, and updates care plans on your behalf.' },
];

const LAB_DATA = [5.8, 5.9, 6.0, 6.1, 6.2, 6.3];

function TrendChart({ accent }: { accent: string }) {
  const max = 6.5, min = 5.5, W = 360, H = 120, P = 10;
  const xs = LAB_DATA.map((_, i) => P + (i * (W - 2 * P) / (LAB_DATA.length - 1)));
  const ys = LAB_DATA.map(v => P + (1 - (v - min) / (max - min)) * (H - 2 * P));
  const d = xs.map((x, i) => `${i === 0 ? 'M' : 'L'}${x} ${ys[i]}`).join(' ');
  const fill = `${d} L${xs[xs.length - 1]} ${H - P} L${xs[0]} ${H - P} Z`;
  const thY = P + (1 - (6.5 - min) / (max - min)) * (H - 2 * P);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 18 }}>
      <path d={fill} fill={`${accent}20`} />
      <path d={d} fill="none" stroke={accent} strokeWidth="1.8" />
      {xs.map((x, i) => (
        <circle key={i} cx={x} cy={ys[i]} r={i === xs.length - 1 ? 4 : 2.5}
          fill={i === xs.length - 1 ? accent : C.paper}
          stroke={accent} strokeWidth="1.5" />
      ))}
      <line x1={P} x2={W - P} y1={thY} y2={thY} stroke={C.ink20} strokeDasharray="3 4" />
    </svg>
  );
}

export function AIFeature({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  return (
    <section style={{
      background: C.dark, color: C.darkInk,
      padding: '96px 28px', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 1000px 500px at 15% 30%, ${accent}30, transparent 60%), radial-gradient(ellipse 800px 400px at 90% 80%, ${accent}15, transparent 50%)`,
      }} />
      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: 64, alignItems: 'center' }}>
          {/* Left copy */}
          <div>
            <Pill tone="dark">
              <Sparkle size={12} style={{ color: accent }} />
              Clyne AI
            </Pill>
            <h2 style={{
              fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em',
              fontSize: 'clamp(44px, 5vw, 72px)', lineHeight: 1, margin: '22px 0 0',
              textWrap: 'balance' as 'balance',
            }}>
              Care that <span style={{ fontStyle: 'italic', color: accent }}>thinks</span><br />
              before you ask.
            </h2>
            <p style={{ fontFamily: FONT.sans, fontSize: 19, lineHeight: 1.5, color: C.darkInk60, marginTop: 20, maxWidth: 460 }}>
              Clyne AI reads your labs, symptoms, and medication history.
              It spots problems early, drafts the provider message for you,
              and previews the next page so you never have to open a new tab.
            </p>
            <div style={{ marginTop: 32, display: 'grid', gap: 14 }}>
              {AI_FEATURES.map(f => (
                <div key={f.k} style={{
                  display: 'grid', gridTemplateColumns: '180px 1fr', gap: 16,
                  paddingBottom: 14, borderBottom: `1px solid ${C.darkLine}`,
                }}>
                  <span style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: accent }}>{f.k}</span>
                  <span style={{ fontFamily: FONT.sans, fontSize: 15, color: C.darkInk, lineHeight: 1.45 }}>{f.v}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 28 }}>
              <Link href="/chat" style={{
                display: 'inline-flex', alignItems: 'center', gap: 10,
                padding: '14px 22px', borderRadius: 999,
                border: `1px solid ${accent}`, background: accent, color: C.dark,
                fontFamily: FONT.sans, fontSize: 15, fontWeight: 500,
                textDecoration: 'none',
              }}>
                Try Clyne AI <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Right visual: mock chat+preview */}
          <div style={{
            background: C.darkPanel, border: `1px solid ${C.darkLine}`,
            borderRadius: 20, padding: 18, overflow: 'hidden',
            boxShadow: `0 60px 120px -30px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.05)`,
          }}>
            {/* window chrome */}
            <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
              {['#FF5F57', '#FEBC2E', '#28C840'].map(c => (
                <span key={c} style={{ width: 10, height: 10, borderRadius: 999, background: c, opacity: 0.6 }} />
              ))}
              <span style={{ flex: 1 }} />
              <span style={{ fontFamily: FONT.mono, fontSize: 10, color: C.darkInk40, letterSpacing: '0.1em' }}>clynehealth.com/chat</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, height: 520 }}>
              {/* Chat side */}
              <div style={{
                background: C.dark, border: `1px solid ${C.darkLine}`,
                padding: 14, display: 'flex', flexDirection: 'column', gap: 10, overflow: 'hidden',
              }}>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.darkInk40, letterSpacing: '0.14em' }}>THREAD · TODAY 2:14 PM</div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <div style={{ background: accent, color: C.dark, padding: '8px 12px', borderRadius: 12, fontFamily: FONT.sans, fontSize: 13, lineHeight: 1.45, maxWidth: '90%' }}>
                    My A1c came back at 6.3. Should I be worried?
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${C.darkLine}`, color: C.darkInk, padding: '8px 12px', borderRadius: 12, fontFamily: FONT.sans, fontSize: 13, lineHeight: 1.45, maxWidth: '90%' }}>
                    6.3 is in the prediabetic range but below the 6.5 threshold. Looking at your last four labs, you're trending up about 0.1 per quarter.
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                  <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${C.darkLine}`, color: C.darkInk, padding: '8px 12px', borderRadius: 12, fontFamily: FONT.sans, fontSize: 13, lineHeight: 1.45, maxWidth: '90%' }}>
                    Given your weight-loss plan starts next week, I'd expect A1c to drop within 60 days. I'll open your dose calendar so we can schedule a retest.
                  </div>
                </div>
                <div style={{ marginTop: 'auto', border: `1px solid ${C.darkLine2}`, padding: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Sparkle size={14} style={{ color: accent }} />
                  <span style={{ flex: 1, fontFamily: FONT.sans, fontSize: 13, color: C.darkInk60 }}>Ask Clyne AI…</span>
                  <span style={{ fontFamily: FONT.mono, fontSize: 10, color: C.darkInk40 }}>⌘K</span>
                </div>
              </div>

              {/* Preview side */}
              <div style={{ background: C.paper, border: `1px solid ${C.darkLine}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                <div style={{ padding: '8px 12px', borderBottom: `1px solid ${C.ink08}`, fontFamily: FONT.mono, fontSize: 10, color: C.ink60, letterSpacing: '0.1em' }}>
                  LAB PREVIEW → /dashboard/labs
                </div>
                <div style={{ padding: 18, flex: 1, color: C.ink }}>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink60, letterSpacing: '0.14em' }}>HEMOGLOBIN A1C</div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', color: C.ink, marginTop: 6 }}>
                    6.3<span style={{ fontSize: 18, color: C.ink40, marginLeft: 4 }}>%</span>
                  </div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 13, color: C.ink60, marginTop: 4 }}>Prediabetic range · last 4 quarters</div>
                  <TrendChart accent={accent} />
                  <div style={{ marginTop: 18, padding: 12, background: C.bone, border: `1px solid ${C.ink08}` }}>
                    <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink60, letterSpacing: '0.14em' }}>AI NOTE</div>
                    <div style={{ fontFamily: FONT.sans, fontSize: 13, color: C.ink, lineHeight: 1.5, marginTop: 6 }}>
                      Projected A1c at week 12 of treatment: <b style={{ color: accent }}>5.7%</b> (normal).
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
