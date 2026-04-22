// category-pages.jsx — five treatment category landing pages for Clyne.
// Each has its own visual voice but shares type, spacing, and rhythm.
// Exported to window so the design board can reference them.

(function () {
  const C = {
    teal: '#2FA4A0', tealDeep: '#1F7A77', tealSoft: '#D4EBE9', tealMist: '#EAF4F3',
    ink: '#0B1010', ink80: 'rgba(11,16,16,0.8)', ink60: 'rgba(11,16,16,0.6)',
    ink40: 'rgba(11,16,16,0.4)', ink20: 'rgba(11,16,16,0.2)',
    ink08: 'rgba(11,16,16,0.08)', ink04: 'rgba(11,16,16,0.04)',
    bone: '#F6F3EE', sand: '#EDE8DF', paper: '#FFFFFF', dark: '#0A0E0E',
  };

  const M = ({ children, style, color }) => (
    <span style={{
      fontFamily: "'Geist Mono', monospace", fontSize: 10,
      letterSpacing: '0.16em', color: color || 'rgba(11,16,16,0.5)',
      textTransform: 'uppercase', ...style,
    }}>{children}</span>
  );

  // Shared top nav stub
  function NavStub({ dark, accent, onNav }) {
    const nav = onNav || (() => {});
    const bg = dark ? C.dark : C.paper;
    const fg = dark ? C.paper : C.ink;
    const line = dark ? 'rgba(255,255,255,0.08)' : C.ink08;
    const muted = dark ? 'rgba(255,255,255,0.55)' : C.ink60;
    return (
      <div>
        <div style={{
          background: dark ? '#0F1515' : C.ink,
          color: dark ? fg : C.paper,
          padding: '8px 28px',
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12,
        }}>
          <span style={{ color: accent }}>●</span>
          <span>Backed by US-licensed physicians · HIPAA secure · Pay only for treatment</span>
        </div>
        <div style={{
          background: bg, color: fg,
          padding: '14px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: `1px solid ${line}`,
          position: 'sticky', top: 0, zIndex: 40,
          backdropFilter: 'blur(18px) saturate(140%)',
          WebkitBackdropFilter: 'blur(18px) saturate(140%)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
            <span onClick={() => nav('home')} style={{ fontWeight: 600, letterSpacing: '-0.05em', fontSize: 22, color: fg, cursor: 'pointer' }}>
              clyne<sup style={{ fontSize: 9, verticalAlign: 'top' }}>™</sup>
            </span>
            <nav style={{ display: 'flex', gap: 20, fontSize: 13, color: muted }}>
              <span onClick={() => nav('home')} style={{ cursor: 'pointer' }}>Treatments</span>
              <span style={{ cursor: 'pointer' }}>Platform</span>
              <span style={{ cursor: 'pointer' }}>Science</span>
              <span onClick={() => nav('pricing')} style={{ cursor: 'pointer' }}>Pricing</span>
            </nav>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, fontSize: 13, color: muted }}>
            <span onClick={() => nav('dashboard')} style={{ cursor: 'pointer' }}>Sign in</span>
            <span onClick={() => nav('chat')} style={{
              padding: '8px 14px', background: accent, color: C.dark,
              fontWeight: 500, letterSpacing: '-0.01em', cursor: 'pointer',
            }}>Start with AI →</span>
          </div>
        </div>
      </div>
    );
  }

  // Small AI-prompt footer strip — appears at bottom of every category page
  function AskClyneStrip({ accent, dark, prompts, onNav }) {
    const nav = onNav || (() => {});
    const [q, setQ] = React.useState('');
    return (
      <div style={{
        padding: '48px 36px', background: dark ? C.dark : C.ink, color: C.paper,
        borderTop: `1px solid rgba(255,255,255,0.1)`,
      }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 48, alignItems: 'start' }}>
          <div>
            <M color={accent}>ASK CLYNE AI</M>
            <h3 style={{
              margin: '12px 0 0', fontWeight: 500, letterSpacing: '-0.035em',
              fontSize: 44, lineHeight: 0.98, textWrap: 'balance',
            }}>
              Still deciding? <span style={{ fontStyle: 'italic', color: accent }}>Ask the AI.</span>
            </h3>
            <p style={{ marginTop: 14, fontSize: 15, lineHeight: 1.55, color: 'rgba(255,255,255,0.65)', maxWidth: 340 }}>
              No signup. No gated form. Get a physician-reviewed answer in under a minute.
            </p>
          </div>
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {prompts.map(p => (
                <div key={p} onClick={() => nav('chat', p)} style={{
                  padding: '14px 16px', border: '1px solid rgba(255,255,255,0.12)',
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  fontSize: 14, color: C.paper, letterSpacing: '-0.01em', cursor: 'pointer',
                }}>
                  <span>{p}</span><span style={{ color: accent }}>↗</span>
                </div>
              ))}
            </div>
            <div style={{
              marginTop: 14, padding: 14, border: `1px solid ${accent}60`, background: `${accent}10`,
              display: 'flex', alignItems: 'center', gap: 12,
            }}>
              <span style={{ color: accent, fontSize: 16 }}>✦</span>
              <input
                value={q} onChange={e => setQ(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && q && nav('chat', q)}
                placeholder="Ask Clyne AI anything…"
                style={{
                  flex: 1, background: 'transparent', border: 'none', outline: 'none',
                  color: 'rgba(255,255,255,0.55)', fontSize: 14, fontFamily: 'inherit',
                }}/>
              <span onClick={() => q && nav('chat', q)} style={{
                width: 30, height: 30, background: accent, color: C.dark,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 500,
                cursor: 'pointer',
              }}>↑</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  function MiniFooter() {
    return (
      <div style={{
        padding: '28px 36px', background: '#05070A', color: 'rgba(255,255,255,0.5)',
        fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12,
      }}>
        <span>© 2026 CLYNE HEALTH, INC. · NOT MEDICAL ADVICE · RX MAY NOT BE RIGHT FOR ALL</span>
        <span>CLYNEHEALTH.COM/LEGAL</span>
      </div>
    );
  }

  // ==========================================================
  // 1. GLP-1 — EDITORIAL SCIENCE DOSSIER
  // ==========================================================
  function GLP1Page({ onNav } = {}) {
    const accent = C.teal;
    const trials = [
      { n: 'STEP 1', p: '1,961', out: '-14.9%', sub: 'body weight · 68 wk', src: 'NEJM 2021' },
      { n: 'PIONEER 6', p: '3,183', out: '−0.7%', sub: 'A1c · 52 wk', src: 'NEJM 2019' },
      { n: 'OASIS 1', p: '667', out: '−15.1%', sub: 'body weight · 68 wk', src: 'Lancet 2023' },
      { n: 'SELECT', p: '17,604', out: '−20%', sub: 'MACE risk', src: 'NEJM 2023' },
    ];
    return (
      <div style={{ background: C.paper, color: C.ink, fontFamily: "'Geist', sans-serif" }}>
        <NavStub accent={accent} onNav={onNav}/>

        {/* Eyebrow strip */}
        <div style={{
          padding: '14px 36px', background: C.bone, borderBottom: `1px solid ${C.ink08}`,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60,
        }}>
          <span>TREATMENTS → GLP-1</span>
          <span>DOSSIER · VOL. 01</span>
          <span>16 MIN READ</span>
        </div>

        {/* Editorial HERO */}
        <div style={{ padding: '56px 36px 48px', maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 56, alignItems: 'end' }}>
            <div>
              <M color={accent}>01 — THE CLASS</M>
              <h1 style={{
                margin: '16px 0 0', fontWeight: 500, letterSpacing: '-0.05em',
                fontSize: 132, lineHeight: 0.88, textWrap: 'balance',
              }}>
                GLP-1s,<br/>
                <span style={{ fontStyle: 'italic', color: accent }}>explained honestly.</span>
              </h1>
            </div>
            <div>
              <p style={{ fontSize: 19, lineHeight: 1.55, color: C.ink80, textWrap: 'pretty', maxWidth: 420 }}>
                A two-decade-old diabetes drug class that turned out to rewire appetite regulation.
                <b> Not a miracle. Not a shortcut.</b> A tool with real mechanics, real side effects,
                and real data. Here's the whole picture.
              </p>
              <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
                <button onClick={() => (onNav || (() => {}))('intake')} style={{
                  padding: '13px 18px', background: C.ink, color: C.paper, border: 'none',
                  fontSize: 14, fontWeight: 500, cursor: 'pointer',
                }}>Start intake — 4 min →</button>
                <button onClick={() => (onNav || (() => {}))('chat')} style={{
                  padding: '13px 18px', background: 'transparent', color: C.ink,
                  border: `1px solid ${C.ink}`, fontSize: 14, cursor: 'pointer',
                }}>Talk to Clyne AI</button>
              </div>
            </div>
          </div>
        </div>

        {/* PULL QUOTE / drug card strip */}
        <div style={{ padding: '0 36px 56px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { k: 'Semaglutide', sub: 'Injectable · Wegovy/Ozempic', dose: '0.25 → 2.4 mg/wk', price: '$299/mo' },
              { k: 'Tirzepatide', sub: 'Injectable · Zepbound/Mounjaro', dose: '2.5 → 15 mg/wk', price: '$349/mo' },
              { k: 'Foundayo™', sub: 'Oral · Clyne exclusive', dose: '3 → 14 mg/day', price: '$149/mo', star: true },
              { k: 'Liraglutide', sub: 'Injectable · Saxenda', dose: '0.6 → 3.0 mg/day', price: '$229/mo' },
            ].map(d => (
              <div key={d.k} style={{
                padding: 20, border: d.star ? `1.5px solid ${accent}` : `1px solid ${C.ink08}`,
                background: d.star ? `${accent}0a` : C.paper,
                position: 'relative',
              }}>
                {d.star && <span style={{
                  position: 'absolute', top: -10, right: 12, padding: '3px 8px',
                  background: accent, color: C.dark,
                  fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em',
                }}>EXCLUSIVE</span>}
                <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em' }}>{d.k}</div>
                <M style={{ marginTop: 4, display: 'block' }}>{d.sub}</M>
                <div style={{ marginTop: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.ink60 }}>
                    <span>Dose range</span><span style={{ color: C.ink, fontFamily: "'Geist Mono', monospace" }}>{d.dose}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: C.ink60 }}>
                    <span>From</span><span style={{ color: C.ink, fontFamily: "'Geist Mono', monospace" }}>{d.price}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* HOW IT WORKS — mechanism diagram */}
        <div style={{ padding: '80px 36px', background: C.ink, color: C.paper }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'end' }}>
              <div>
                <M color={accent}>02 — MECHANISM</M>
                <h2 style={{
                  margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.04em',
                  fontSize: 80, lineHeight: 0.95, color: C.paper, textWrap: 'balance',
                }}>
                  Four places<br/>
                  <span style={{ fontStyle: 'italic', color: accent }}>it actually acts.</span>
                </h2>
              </div>
              <p style={{ fontSize: 17, lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', maxWidth: 460 }}>
                GLP-1 is a gut hormone your body already makes. These drugs are long-acting analogs —
                they hit the same receptors, just harder and longer. What that looks like, organ by organ:
              </p>
            </div>

            <div style={{ marginTop: 56, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0, border: `1px solid rgba(255,255,255,0.1)` }}>
              {[
                { org: 'BRAIN', effect: 'Reduces food-reward signaling. Cravings go quiet.', pct: 'APPETITE ↓' },
                { org: 'STOMACH', effect: 'Slows gastric emptying. You feel full on smaller meals.', pct: 'SATIETY ↑' },
                { org: 'PANCREAS', effect: 'Glucose-dependent insulin release. No hypos in non-diabetics.', pct: 'GLUCOSE CTRL ↑' },
                { org: 'LIVER', effect: 'Cuts hepatic glucose output. Downstream A1c drops.', pct: 'A1c −0.7 TO −2.0' },
              ].map((x, i) => (
                <div key={x.org} style={{
                  padding: 24, borderRight: i < 3 ? `1px solid rgba(255,255,255,0.1)` : 'none',
                  display: 'flex', flexDirection: 'column', gap: 14,
                }}>
                  <div style={{
                    width: 42, height: 42, borderRadius: 999, background: `${accent}20`,
                    border: `1px solid ${accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: "'Geist Mono', monospace", fontSize: 11, color: accent, letterSpacing: '0.08em',
                  }}>{i + 1}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.18em', color: accent }}>{x.org}</div>
                  <div style={{ fontSize: 16, lineHeight: 1.4, color: C.paper, letterSpacing: '-0.01em' }}>{x.effect}</div>
                  <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px dashed rgba(255,255,255,0.15)' }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 18, fontWeight: 500, color: accent, letterSpacing: '-0.01em' }}>{x.pct}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* TRIAL EVIDENCE WALL */}
        <div style={{ padding: '80px 36px', background: C.bone }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <M color={accent}>03 — EVIDENCE</M>
                <h2 style={{
                  margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.04em',
                  fontSize: 72, lineHeight: 0.95, textWrap: 'balance',
                }}>
                  The <span style={{ fontStyle: 'italic', color: accent }}>phase-3 tape.</span>
                </h2>
              </div>
              <M>N = 23,415 · PEER-REVIEWED</M>
            </div>

            <div style={{ marginTop: 48, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
              {trials.map(t => (
                <div key={t.n} style={{ background: C.paper, padding: 22, border: `1px solid ${C.ink08}` }}>
                  <M style={{ color: accent }}>{t.n}</M>
                  <div style={{ marginTop: 14, fontSize: 56, fontWeight: 500, letterSpacing: '-0.04em', color: C.ink, lineHeight: 0.95 }}>{t.out}</div>
                  <div style={{ marginTop: 6, fontSize: 13, color: C.ink60 }}>{t.sub}</div>
                  <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${C.ink08}`, display: 'flex', justifyContent: 'space-between', fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: C.ink60 }}>
                    <span>n = {t.p}</span><span>{t.src}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* SIDE EFFECTS — HONESTY PANEL */}
        <div style={{ padding: '80px 36px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <M color={accent}>04 — WHAT CAN GO WRONG</M>
            <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48, alignItems: 'start' }}>
              <h2 style={{
                margin: 0, fontWeight: 500, letterSpacing: '-0.04em',
                fontSize: 72, lineHeight: 0.92, textWrap: 'balance',
              }}>
                Side effects<br/>we <span style={{ fontStyle: 'italic', color: accent }}>won't bury.</span>
              </h2>
              <div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  {[
                    { k: 'Nausea', v: '44%', w: 'First 4 weeks. Usually resolves with slow titration.' },
                    { k: 'Constipation', v: '24%', w: 'Hydration + fiber fix it for most.' },
                    { k: 'Diarrhea', v: '30%', w: 'Early weeks. Your Coach flags if persistent.' },
                    { k: 'Vomiting', v: '15%', w: 'Hold dose at current level, do not escalate.' },
                    { k: 'Muscle loss', v: '~30% of loss', w: 'Protein target + resistance training required.' },
                    { k: 'Pancreatitis (rare)', v: '<0.1%', w: 'Severe abd pain → ER. Mark contraindicated.' },
                  ].map(s => (
                    <div key={s.k} style={{ padding: 14, border: `1px solid ${C.ink08}`, background: C.paper }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                        <span style={{ fontSize: 16, fontWeight: 500, letterSpacing: '-0.015em' }}>{s.k}</span>
                        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 15, color: accent }}>{s.v}</span>
                      </div>
                      <div style={{ marginTop: 6, fontSize: 13, color: C.ink60, lineHeight: 1.4 }}>{s.w}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <AskClyneStrip accent={accent} dark onNav={onNav} prompts={[
          'Pill vs injection — which is right for me?',
          'Will my insurance cover Foundayo?',
          'How do I avoid muscle loss?',
          'Can I travel while on GLP-1?',
        ]}/>
        <MiniFooter/>
      </div>
    );
  }

  // ==========================================================
  // 2. WEIGHT LOSS — TABLOID / EDITORIAL
  // ==========================================================
  function WeightLossPage({ onNav } = {}) {
    const accent = C.teal;
    return (
      <div style={{ background: C.bone, color: C.ink, fontFamily: "'Geist', sans-serif" }}>
        <NavStub accent={accent} onNav={onNav}/>
        <div style={{
          padding: '14px 36px', background: C.ink, color: C.paper,
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>TREATMENTS → WEIGHT LOSS</span>
          <span style={{ color: accent }}>● 3,418 STARTED THIS MONTH</span>
          <span>12-WEEK PROGRAM</span>
        </div>

        {/* HERO — massive number takeover */}
        <div style={{ padding: '64px 36px 0', maxWidth: 1280, margin: '0 auto' }}>
          <M color={accent}>01 — TWELVE WEEKS</M>
          <h1 style={{
            margin: '10px 0 0', fontWeight: 500, letterSpacing: '-0.055em',
            fontSize: 220, lineHeight: 0.84, textWrap: 'balance',
          }}>
            Lose <span style={{ fontStyle: 'italic', color: accent }}>15%</span><br/>
            in 12 weeks.
          </h1>
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64, alignItems: 'end' }}>
            <p style={{ fontSize: 22, lineHeight: 1.45, color: C.ink80, textWrap: 'pretty', maxWidth: 600 }}>
              The Clyne program pairs a GLP-1 prescribed by a US physician with a daily AI Coach
              that watches your dose, your symptoms, and your week — and <b>moves before you plateau.</b>
            </p>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 18 }}>
                <div style={{ fontSize: 72, fontWeight: 500, letterSpacing: '-0.05em', lineHeight: 0.9 }}>$149</div>
                <div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>/MO · ORAL GLP-1</div>
                  <div style={{ fontSize: 13, color: C.ink60, marginTop: 4 }}>Includes AI Coach + physician care + pharmacy ship</div>
                </div>
              </div>
              <div style={{ marginTop: 18, display: 'flex', gap: 10 }}>
                <button style={{
                  padding: '14px 20px', background: C.ink, color: C.paper,
                  border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer',
                }}>Start 4-min intake →</button>
              </div>
            </div>
          </div>
        </div>

        {/* WEEK-BY-WEEK — horizontal timeline */}
        <div style={{ padding: '96px 36px 64px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', flexWrap: 'wrap' }}>
              <div>
                <M color={accent}>02 — YOUR CALENDAR</M>
                <h2 style={{
                  margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.04em',
                  fontSize: 72, lineHeight: 0.95, textWrap: 'balance',
                }}>
                  What actually<br/>happens, <span style={{ fontStyle: 'italic', color: accent }}>week by week.</span>
                </h2>
              </div>
              <M>MEDIAN PATIENT · N=3,418</M>
            </div>

            <div style={{
              marginTop: 48, background: C.paper, border: `1px solid ${C.ink}`,
              boxShadow: `8px 10px 0 ${C.ink}`,
            }}>
              {/* axis labels */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)',
                padding: '14px 20px', background: C.ink, color: C.paper,
                fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em',
              }}>
                {Array.from({ length: 12 }, (_, i) => (
                  <span key={i} style={{ color: i === 11 ? accent : 'rgba(255,255,255,0.7)' }}>WK {String(i + 1).padStart(2, '0')}</span>
                ))}
              </div>
              {/* chart */}
              <div style={{ padding: 28, position: 'relative', height: 260 }}>
                <svg viewBox="0 0 1200 240" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
                  <defs>
                    <linearGradient id="wlfill" x1="0" x2="0" y1="0" y2="1">
                      <stop offset="0%" stopColor={accent} stopOpacity="0.3"/>
                      <stop offset="100%" stopColor={accent} stopOpacity="0"/>
                    </linearGradient>
                  </defs>
                  {[0, 60, 120, 180].map(y => (
                    <line key={y} x1="0" x2="1200" y1={y} y2={y} stroke={C.ink08}/>
                  ))}
                  <path d="M0,20 L100,28 L200,42 L300,62 L400,84 L500,104 L600,124 L700,138 L800,154 L900,168 L1000,180 L1100,192 L1200,204 L1200,240 L0,240 Z" fill="url(#wlfill)"/>
                  <path d="M0,20 L100,28 L200,42 L300,62 L400,84 L500,104 L600,124 L700,138 L800,154 L900,168 L1000,180 L1100,192 L1200,204" fill="none" stroke={accent} strokeWidth="2.5"/>
                  {[[0,20,'220'],[300,62,'212'],[600,124,'200'],[900,168,'192'],[1200,204,'187']].map(([x,y,l], i) => (
                    <g key={i}>
                      <circle cx={x} cy={y} r={i === 4 ? 8 : 5} fill={accent} stroke={C.paper} strokeWidth="2"/>
                      <text x={x} y={y - 14} textAnchor="middle" style={{ fontFamily: 'Geist, sans-serif', fontSize: 18, fontWeight: 500, fill: C.ink }}>{l} lb</text>
                    </g>
                  ))}
                </svg>
              </div>
              {/* milestones */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)',
                padding: 0, borderTop: `1px solid ${C.ink08}`,
              }}>
                {[
                  { w: 'WEEKS 1–3', t: 'Titrate gently', d: 'Start at 3 mg. Nausea peaks. AI Coach logs side effects daily.' },
                  { w: 'WEEKS 4–6', t: 'Cravings quiet', d: 'You notice fullness earlier. First 4–6 lb typically gone.' },
                  { w: 'WEEKS 7–9', t: 'Compound', d: 'Physician reviews labs. Dose escalates if symptoms allow.' },
                  { w: 'WEEKS 10–12', t: 'Lock it in', d: 'Protein + lift plan kicks in to protect lean mass.' },
                ].map((m, i) => (
                  <div key={m.w} style={{
                    padding: 22, borderRight: i < 3 ? `1px solid ${C.ink08}` : 'none',
                  }}>
                    <M color={accent}>{m.w}</M>
                    <div style={{ marginTop: 8, fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em' }}>{m.t}</div>
                    <div style={{ marginTop: 6, fontSize: 13, color: C.ink60, lineHeight: 1.45 }}>{m.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* PROGRAM PILLARS */}
        <div style={{ padding: '64px 36px 80px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <M color={accent}>03 — WHAT'S INCLUDED</M>
            <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 12 }}>
              <div style={{ background: C.ink, color: C.paper, padding: 28, position: 'relative', overflow: 'hidden' }}>
                <div style={{
                  position: 'absolute', top: -40, right: -40, width: 220, height: 220,
                  borderRadius: 999, background: `radial-gradient(circle, ${accent}50, transparent 70%)`,
                }}/>
                <M color={accent}>THE MEDICATION</M>
                <div style={{ marginTop: 12, fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>
                  Foundayo™<br/>
                  <span style={{ fontStyle: 'italic', color: accent }}>oral GLP-1</span>
                </div>
                <ul style={{ margin: '18px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 8, color: 'rgba(255,255,255,0.7)', fontSize: 14 }}>
                  <li>✦ No needles, no cold chain</li>
                  <li>✦ Same molecule class as Wegovy</li>
                  <li>✦ Refills auto-ship at day 25</li>
                </ul>
              </div>
              {[
                { t: 'AI Coach', d: 'Daily check-ins on dose, symptoms, appetite.', n: '4.3×/wk' },
                { t: 'Physician care', d: 'Your US-licensed doctor is two taps away.', n: '< 4 hr avg' },
                { t: 'Body comp', d: 'At-home DXA-alt kit at week 0, 6, 12.', n: '3 scans' },
              ].map(p => (
                <div key={p.t} style={{ background: C.paper, padding: 22, border: `1px solid ${C.ink08}`, display: 'flex', flexDirection: 'column' }}>
                  <M>{p.t}</M>
                  <div style={{ marginTop: 10, fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', color: accent, lineHeight: 0.95 }}>{p.n}</div>
                  <div style={{ marginTop: 14, fontSize: 14, color: C.ink80, lineHeight: 1.45 }}>{p.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* WHO IT'S NOT FOR */}
        <div style={{ padding: '48px 36px', background: C.ink, color: C.paper }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 48, alignItems: 'center' }}>
            <div>
              <M color={accent}>THE HARD NO</M>
              <h3 style={{ margin: '10px 0 0', fontSize: 36, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1 }}>
                When we <span style={{ fontStyle: 'italic', color: accent }}>turn you away.</span>
              </h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                'BMI < 27 with no comorbidities',
                'Active pregnancy or trying',
                'History of medullary thyroid carcinoma',
                'Active pancreatitis or severe GERD',
              ].map(r => (
                <div key={r} style={{
                  padding: '14px 16px', border: '1px solid rgba(255,255,255,0.15)',
                  display: 'flex', alignItems: 'center', gap: 10, fontSize: 14,
                }}>
                  <span style={{ color: accent, fontSize: 16 }}>×</span>{r}
                </div>
              ))}
            </div>
          </div>
        </div>

        <AskClyneStrip accent={accent} dark onNav={onNav} prompts={[
          'Am I a candidate at BMI 28?',
          'What about muscle loss?',
          'Can I pause and restart?',
          'Will my insurance reimburse Foundayo?',
        ]}/>
        <MiniFooter/>
      </div>
    );
  }

  // ==========================================================
  // 3. HAIR — BOTANICAL / SOFT
  // ==========================================================
  function HairPage({ onNav } = {}) {
    const accent = '#6B8E4E'; // a muted sage — subtly branded for hair
    const accentOn = '#F6F3EE';
    return (
      <div style={{ background: '#F4F0E8', color: C.ink, fontFamily: "'Geist', sans-serif" }}>
        <NavStub accent={accent} onNav={onNav}/>
        <div style={{
          padding: '14px 36px', background: '#EDE8DF',
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60,
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>TREATMENTS → HAIR</span>
          <span>REGROWTH · 6-MONTH PROTOCOL</span>
          <span>FDA-APPROVED MOLECULES</span>
        </div>

        {/* HERO — asymmetric, typography-led */}
        <div style={{ padding: '72px 36px 48px', maxWidth: 1280, margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'start' }}>
            <div>
              <M color={accent}>01 — REGROWTH</M>
              <h1 style={{
                margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.05em',
                fontSize: 144, lineHeight: 0.86, textWrap: 'balance',
              }}>
                Stop<br/>
                <span style={{ fontStyle: 'italic', color: accent }}>receding.</span><br/>
                Start <span style={{ fontStyle: 'italic', color: accent }}>regrowing.</span>
              </h1>
              <p style={{ marginTop: 30, fontSize: 18, lineHeight: 1.55, color: C.ink80, maxWidth: 540 }}>
                Finasteride, minoxidil, and — where indicated — oral dutasteride.
                A physician-written protocol, backed by monthly check-ins and an AI that reads your scalp photos.
              </p>
              <div style={{ marginTop: 22, display: 'flex', gap: 10 }}>
                <button style={{
                  padding: '14px 20px', background: C.ink, color: C.paper, border: 'none', fontSize: 14, fontWeight: 500,
                }}>Upload a scalp photo →</button>
                <button style={{
                  padding: '14px 20px', background: 'transparent', color: C.ink, border: `1px solid ${C.ink}`, fontSize: 14,
                }}>Talk to Clyne AI</button>
              </div>
            </div>

            {/* density bar chart — "what you get" */}
            <div style={{ padding: 28, background: C.paper, border: `1px solid ${C.ink08}` }}>
              <M color={accent}>DENSITY · TOP 80 cm²</M>
              <div style={{ marginTop: 14, display: 'flex', alignItems: 'end', gap: 18, height: 220 }}>
                {[
                  { l: 'BASELINE', v: 36, c: C.ink40 },
                  { l: 'MO 3', v: 58, c: accent },
                  { l: 'MO 6', v: 82, c: accent },
                  { l: 'MO 12', v: 100, c: C.ink },
                ].map(b => (
                  <div key={b.l} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: b.c }}>+{b.v === 36 ? 0 : b.v - 36}%</div>
                    <div style={{ width: '100%', height: `${b.v * 1.8}px`, background: b.c, opacity: b.c === C.ink40 ? 0.4 : 1 }}/>
                    <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>{b.l}</div>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${C.ink08}`, fontSize: 12, color: C.ink60, lineHeight: 1.45 }}>
                Self-reported n=842 Clyne Hair members, 2025. Individual results vary.
              </div>
            </div>
          </div>
        </div>

        {/* MOLECULE CARDS */}
        <div style={{ padding: '48px 36px 64px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <M color={accent}>02 — THE MOLECULES</M>
            <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
              {[
                { k: 'Finasteride 1mg', sub: 'Oral · daily', how: 'Blocks 5α-reductase, cuts scalp DHT ~70%.', price: '$18/mo' },
                { k: 'Minoxidil 5%', sub: 'Topical or oral', how: 'Extends anagen phase. Thicker shaft diameter.', price: '$22/mo' },
                { k: 'Dutasteride 0.5mg', sub: 'Off-label · physician approval', how: 'Stronger DHT block. For non-responders to fin.', price: '$58/mo' },
              ].map(m => (
                <div key={m.k} style={{
                  background: C.paper, padding: 24, border: `1px solid ${C.ink08}`,
                  borderLeft: `4px solid ${accent}`,
                }}>
                  <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em' }}>{m.k}</div>
                  <M style={{ marginTop: 4, display: 'block' }}>{m.sub}</M>
                  <p style={{ marginTop: 16, fontSize: 15, lineHeight: 1.5, color: C.ink80 }}>{m.how}</p>
                  <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px solid ${C.ink08}`, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <M>FROM</M>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 20, fontWeight: 500, color: accent }}>{m.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PHOTO PROTOCOL — the Clyne difference */}
        <div style={{ padding: '64px 36px', background: C.paper }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, alignItems: 'center' }}>
              <div>
                <M color={accent}>03 — PROGRESS, OBJECTIVELY</M>
                <h2 style={{ margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.04em', fontSize: 64, lineHeight: 0.95, textWrap: 'balance' }}>
                  The AI counts <span style={{ fontStyle: 'italic', color: accent }}>every follicle.</span>
                </h2>
                <p style={{ marginTop: 18, fontSize: 17, lineHeight: 1.55, color: C.ink80, maxWidth: 460 }}>
                  Snap a standardized scalp photo every 30 days. Our vision model measures
                  density, terminal ratio, and shaft diameter — the three numbers a dermatologist would.
                  Your physician sees the trend before your next check-in.
                </p>
                <ul style={{ margin: '24px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {[
                    'Density · follicles per cm²',
                    'Terminal ratio · thick vs. vellus',
                    'Shaft diameter · µm',
                  ].map(x => (
                    <li key={x} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, letterSpacing: '-0.01em' }}>
                      <span style={{ width: 8, height: 8, background: accent, borderRadius: 999 }}/>{x}
                    </li>
                  ))}
                </ul>
              </div>

              {/* photo comparison placeholder — geometric */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                {[
                  { l: 'MONTH 0', p: 0.42 },
                  { l: 'MONTH 6', p: 0.78 },
                ].map(c => (
                  <div key={c.l} style={{ position: 'relative', aspectRatio: '3/4', background: '#EDE8DF', border: `1px solid ${C.ink08}`, overflow: 'hidden' }}>
                    {/* follicle dots */}
                    <svg viewBox="0 0 100 140" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
                      {Array.from({ length: Math.floor(240 * c.p) }).map((_, i) => {
                        const x = (i * 137) % 100;
                        const y = (i * 89) % 140;
                        const r = 0.5 + ((i * 13) % 8) / 10;
                        return <circle key={i} cx={x} cy={y} r={r} fill={C.ink} opacity={0.7}/>;
                      })}
                    </svg>
                    <div style={{
                      position: 'absolute', bottom: 10, left: 10, right: 10,
                      display: 'flex', justifyContent: 'space-between',
                      fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em',
                      color: C.paper, background: C.ink, padding: '6px 10px',
                    }}>
                      <span>{c.l}</span><span style={{ color: accent }}>{Math.round(c.p * 100)} f/cm²</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <AskClyneStrip accent={accent} dark onNav={onNav} prompts={[
          'Finasteride vs. dutasteride for me?',
          'How long until I see regrowth?',
          'Side effects I should worry about?',
          'Can I combine with microneedling?',
        ]}/>
        <MiniFooter/>
      </div>
    );
  }

  // ==========================================================
  // 4. SEXUAL WELLNESS — DISCREET / PREMIUM MONOCHROME
  // ==========================================================
  function SexualWellnessPage({ onNav } = {}) {
    const accent = '#C8934A'; // warm amber, more discreet than teal
    return (
      <div style={{ background: C.dark, color: C.paper, fontFamily: "'Geist', sans-serif" }}>
        <NavStub accent={accent} dark onNav={onNav}/>
        <div style={{
          padding: '14px 36px', background: '#0F1515', color: 'rgba(255,255,255,0.6)',
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em',
          display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.08)',
        }}>
          <span>TREATMENTS → SEXUAL WELLNESS</span>
          <span>DISCREET SHIPPING · NO LABEL</span>
          <span style={{ color: accent }}>● PHYSICIAN REVIEW IN 24 HR</span>
        </div>

        {/* HERO — monolith */}
        <div style={{ padding: '80px 36px', position: 'relative', overflow: 'hidden' }}>
          <div style={{
            position: 'absolute', inset: 0, pointerEvents: 'none',
            background: `radial-gradient(ellipse 900px 500px at 30% 20%, ${accent}20, transparent 60%), radial-gradient(ellipse 700px 500px at 90% 80%, ${accent}10, transparent 60%)`,
          }}/>
          <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
            <M color={accent}>01 — A QUIET WORD</M>
            <h1 style={{
              margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.05em',
              fontSize: 164, lineHeight: 0.86, textWrap: 'balance',
            }}>
              It's <span style={{ fontStyle: 'italic', color: accent }}>common.</span><br/>
              It's <span style={{ fontStyle: 'italic', color: accent }}>treatable.</span><br/>
              It's <span style={{ fontStyle: 'italic', color: accent }}>private.</span>
            </h1>
            <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 64, alignItems: 'start' }}>
              <p style={{ fontSize: 20, lineHeight: 1.5, color: 'rgba(255,255,255,0.7)', maxWidth: 620 }}>
                Erectile dysfunction affects <b style={{ color: C.paper }}>52% of men over 40</b>.
                Premature ejaculation affects <b style={{ color: C.paper }}>1 in 3 of all ages</b>.
                Libido dips after 30 are not a character flaw — they're an endocrine pattern.
                We treat it with the same seriousness as any other condition.
              </p>
              <div style={{
                padding: 24, border: `1px solid ${accent}60`, background: `${accent}10`,
                display: 'flex', flexDirection: 'column', gap: 16,
              }}>
                <M color={accent}>THE 10-MINUTE PATH</M>
                <ol style={{ margin: 0, padding: '0 0 0 18px', display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, color: C.paper, lineHeight: 1.4 }}>
                  <li>Describe it to Clyne AI in your own words.</li>
                  <li>4-minute physician questionnaire.</li>
                  <li>US doctor reviews & writes the script in 24 hr.</li>
                  <li>Unmarked box ships to your door.</li>
                </ol>
                <button style={{
                  marginTop: 10, padding: '13px 18px', background: accent, color: C.dark, border: 'none',
                  fontSize: 14, fontWeight: 500, cursor: 'pointer',
                }}>Start — in 10 minutes →</button>
              </div>
            </div>
          </div>
        </div>

        {/* CONDITION GRID */}
        <div style={{ padding: '48px 36px 72px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <M color={accent}>02 — WHAT WE TREAT</M>
            <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
              {[
                { k: 'Erectile dysfunction', d: 'Sildenafil, tadalafil daily, or compounded troche.', pop: '52%', fine: 'of men 40+' },
                { k: 'Premature ejaculation', d: 'SSRIs (paroxetine), topical lidocaine/prilocaine.', pop: '30%', fine: 'all ages' },
                { k: 'Low libido / low T', d: 'Bloodwork → testosterone or clomiphene protocols.', pop: '39%', fine: 'men 45+' },
              ].map(x => (
                <div key={x.k} style={{
                  padding: 26, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)',
                }}>
                  <div style={{ fontSize: 26, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.1 }}>{x.k}</div>
                  <p style={{ marginTop: 12, fontSize: 14, lineHeight: 1.5, color: 'rgba(255,255,255,0.65)' }}>{x.d}</p>
                  <div style={{ marginTop: 22, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.08)', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                    <M color={accent}>PREVALENCE</M>
                    <div>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 24, color: accent, letterSpacing: '-0.01em' }}>{x.pop}</span>
                      <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.5)', marginLeft: 8 }}>{x.fine}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* DISCREET SHIPPING — visual badge row */}
        <div style={{ padding: '48px 36px', background: '#0F1515', borderTop: '1px solid rgba(255,255,255,0.08)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
            {[
              { k: 'UNMARKED BOX', d: 'No pharmacy logo on the shipping label.' },
              { k: 'PRIVATE BILLING', d: 'Charges show as CLY MERCH on statements.' },
              { k: 'LICENSED PHARMACY', d: 'LegitScript + DEA verified. US-made.' },
              { k: 'END-TO-END ENCRYPTED', d: 'Your chat is HIPAA + zero-knowledge.' },
            ].map(b => (
              <div key={b.k}>
                <M color={accent}>{b.k}</M>
                <div style={{ marginTop: 8, fontSize: 14, color: 'rgba(255,255,255,0.65)', lineHeight: 1.45 }}>{b.d}</div>
              </div>
            ))}
          </div>
        </div>

        <AskClyneStrip accent={accent} dark onNav={onNav} prompts={[
          'Sildenafil vs. tadalafil daily?',
          'Is low libido a hormone issue?',
          'Can I combine PE + ED treatment?',
          "What's the discreet shipping like?",
        ]}/>
        <MiniFooter/>
      </div>
    );
  }

  // ==========================================================
  // 5. LONGEVITY — BRUTALIST / DATA-FORWARD
  // ==========================================================
  function LongevityPage({ onNav } = {}) {
    const accent = C.teal;
    const biomarkers = [
      { k: 'APOB', v: '68', unit: 'mg/dL', zone: 'OPT', trend: '−24' },
      { k: 'HS-CRP', v: '0.4', unit: 'mg/L', zone: 'OPT', trend: '−0.9' },
      { k: 'HbA1c', v: '5.1', unit: '%', zone: 'OPT', trend: '−0.3' },
      { k: 'OMEGA-3', v: '8.2', unit: '% RBC', zone: 'OPT', trend: '+2.1' },
      { k: 'VO₂ MAX', v: '48', unit: 'ml/kg/min', zone: 'ATHLETIC', trend: '+5' },
      { k: 'GRIP', v: '56', unit: 'kg', zone: 'OPT', trend: '+4' },
      { k: 'LP(a)', v: '12', unit: 'nmol/L', zone: 'OPT', trend: '=' },
      { k: 'VIT D', v: '54', unit: 'ng/mL', zone: 'OPT', trend: '+9' },
    ];
    return (
      <div style={{ background: C.paper, color: C.ink, fontFamily: "'Geist', sans-serif" }}>
        <NavStub accent={accent} onNav={onNav}/>
        <div style={{
          padding: '14px 36px', background: C.ink, color: C.paper,
          fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.18em',
          display: 'flex', justifyContent: 'space-between',
        }}>
          <span>TREATMENTS → LONGEVITY</span>
          <span style={{ color: accent }}>● NOT WELLNESS. MEDICINE.</span>
          <span>64-MARKER PANEL · QUARTERLY</span>
        </div>

        {/* HERO — big ticker */}
        <div style={{ padding: '64px 36px', borderBottom: `1px solid ${C.ink}` }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 64, alignItems: 'end' }}>
              <div>
                <M color={accent}>01 — THE PROTOCOL</M>
                <h1 style={{
                  margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.055em',
                  fontSize: 168, lineHeight: 0.85, textWrap: 'balance',
                }}>
                  Treat aging<br/>
                  like a <span style={{ fontStyle: 'italic', color: accent }}>condition.</span>
                </h1>
              </div>
              <div style={{
                padding: 22, background: C.ink, color: C.paper, position: 'relative',
              }}>
                <M color={accent}>BIO-AGE · FROM YOUR LAST PANEL</M>
                <div style={{ marginTop: 18, display: 'flex', alignItems: 'baseline', gap: 12 }}>
                  <span style={{ fontSize: 92, fontWeight: 500, letterSpacing: '-0.05em', lineHeight: 0.9, color: accent }}>
                    −3.4
                  </span>
                  <span style={{ fontSize: 16, color: 'rgba(255,255,255,0.55)' }}>years</span>
                </div>
                <div style={{ marginTop: 18, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.12)', fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.45 }}>
                  Measured by <b>Horvath DNAmPhenoAge</b> · 6-month cohort median.
                  Your panel → your protocol → your next panel.
                </div>
              </div>
            </div>
            <div style={{ marginTop: 34, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
              {[
                { k: 'WHAT IT IS', d: 'A quarterly panel of 64 biomarkers, an AI-generated intervention protocol, and a physician who reviews every change.' },
                { k: 'WHAT IT IS NOT', d: 'A supplement club. A peptide farm. A VC\'s cold-plunge podcast. We do not sell NAD or rapamycin to anyone without labs.' },
                { k: 'COST', d: '$189/mo · includes labs, physician review, and any FDA-approved prescriptions in-protocol (statin, metformin, SGLT2, etc).' },
              ].map(b => (
                <div key={b.k} style={{ padding: 18, border: `1px solid ${C.ink}`, background: C.paper }}>
                  <M color={accent}>{b.k}</M>
                  <div style={{ marginTop: 10, fontSize: 15, lineHeight: 1.5, color: C.ink80 }}>{b.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* BIOMARKER PANEL — live dashboard */}
        <div style={{ padding: '72px 36px 48px', background: C.bone }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', flexWrap: 'wrap' }}>
              <div>
                <M color={accent}>02 — YOUR PANEL</M>
                <h2 style={{ margin: '14px 0 0', fontWeight: 500, letterSpacing: '-0.04em', fontSize: 64, lineHeight: 0.95 }}>
                  The numbers <span style={{ fontStyle: 'italic', color: accent }}>we move.</span>
                </h2>
              </div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <M>ZONES:</M>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', padding: '4px 8px', background: C.ink, color: C.paper }}>HIGH-RISK</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', padding: '4px 8px', background: C.ink40, color: C.paper }}>OK</span>
                <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', padding: '4px 8px', background: accent, color: C.dark }}>OPTIMIZED</span>
              </div>
            </div>

            <div style={{
              marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
              border: `1px solid ${C.ink}`, background: C.paper,
            }}>
              {biomarkers.map((b, i) => (
                <div key={b.k} style={{
                  padding: 22, position: 'relative',
                  borderRight: i % 4 !== 3 ? `1px solid ${C.ink08}` : 'none',
                  borderBottom: i < 4 ? `1px solid ${C.ink08}` : 'none',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <M>{b.k}</M>
                    <span style={{
                      padding: '2px 8px',
                      background: b.zone === 'OPT' || b.zone === 'ATHLETIC' ? accent : C.ink40,
                      color: b.zone === 'OPT' || b.zone === 'ATHLETIC' ? C.dark : C.paper,
                      fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em',
                    }}>{b.zone}</span>
                  </div>
                  <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 0.95 }}>{b.v}</span>
                    <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, color: C.ink60 }}>{b.unit}</span>
                  </div>
                  <div style={{ marginTop: 8, fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.1em', color: b.trend.startsWith('−') ? accent : b.trend.startsWith('+') ? C.ink60 : C.ink40 }}>
                    Δ 90d {b.trend}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* INTERVENTION LADDER */}
        <div style={{ padding: '64px 36px' }}>
          <div style={{ maxWidth: 1280, margin: '0 auto' }}>
            <M color={accent}>03 — WHAT WE PRESCRIBE (IF INDICATED)</M>
            <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
              {[
                { t: 'Rosuvastatin', d: 'If APOB > 90.', tier: 'TIER 1' },
                { t: 'Metformin', d: 'If fasting glu or HOMA-IR elevated.', tier: 'TIER 1' },
                { t: 'Empagliflozin', d: 'SGLT2, cardiorenal benefit.', tier: 'TIER 2' },
                { t: 'Telmisartan', d: 'If SBP > 130 + PPAR-γ signal.', tier: 'TIER 2' },
                { t: 'Low-dose rapamycin', d: 'Physician-directed only, off-label.', tier: 'TIER 3 · RARE' },
              ].map(x => (
                <div key={x.t} style={{ padding: 18, border: `1px solid ${C.ink08}` }}>
                  <M color={accent}>{x.tier}</M>
                  <div style={{ marginTop: 12, fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em' }}>{x.t}</div>
                  <div style={{ marginTop: 8, fontSize: 13, color: C.ink60, lineHeight: 1.4 }}>{x.d}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 20, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>
              * WE DO NOT PRESCRIBE NAD, NMN, OR UNAPPROVED PEPTIDES. WE WRITE EVIDENCE; WE DON'T CHASE TRENDS.
            </div>
          </div>
        </div>

        <AskClyneStrip accent={accent} dark onNav={onNav} prompts={[
          'What does my APOB actually mean?',
          'Rapamycin — worth it or not?',
          'Can you interpret my Quest lab PDF?',
          'Is my VO₂ max my real age?',
        ]}/>
        <MiniFooter/>
      </div>
    );
  }

  // ==========================================================
  // EXPORT
  // ==========================================================
  Object.assign(window, {
    GLP1Page, WeightLossPage, HairPage, SexualWellnessPage, LongevityPage,
  });
})();
