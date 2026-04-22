// board-extras.jsx — more artboards for the design board.
// Self-contained, uses only local constants. Exports to window.

(function () {
  const C = {
    teal: '#2FA4A0', tealDeep: '#1F7A77', tealSoft: '#D4EBE9', tealMist: '#EAF4F3',
    ink: '#0B1010', ink80: 'rgba(11,16,16,0.8)', ink60: 'rgba(11,16,16,0.6)',
    ink40: 'rgba(11,16,16,0.4)', ink20: 'rgba(11,16,16,0.2)',
    ink08: 'rgba(11,16,16,0.08)', ink04: 'rgba(11,16,16,0.04)',
    bone: '#F6F3EE', sand: '#EDE8DF', paper: '#FFFFFF', dark: '#0A0E0E',
  };

  const M = ({ children, style }) => (
    <span style={{
      fontFamily: "'Geist Mono', monospace", fontSize: 10,
      letterSpacing: '0.14em', color: 'rgba(11,16,16,0.5)',
      textTransform: 'uppercase', ...style,
    }}>{children}</span>
  );

  // ============================================================
  // PRODUCT DETAIL — Foundayo
  // ============================================================
  function ProductPage({ accent = C.teal, onNav }) {
    const nav = onNav || (() => {});
    return (
      <div style={{ background: C.paper, color: C.ink, padding: 0, fontFamily: "'Geist', sans-serif" }}>
        {/* top nav stub */}
        <div style={{ padding: '18px 36px', borderBottom: `1px solid ${C.ink08}`, display: 'flex', alignItems: 'center', gap: 24, position: 'sticky', top: 0, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(18px)', zIndex: 40 }}>
          <span onClick={() => nav('home')} style={{ fontWeight: 600, letterSpacing: '-0.05em', fontSize: 22, cursor: 'pointer' }}>clyne<sup style={{ fontSize: 9, verticalAlign: 'top' }}>™</sup></span>
          <nav style={{ display: 'flex', gap: 20, fontSize: 13, color: C.ink60 }}>
            <span onClick={() => nav('home')} style={{ cursor: 'pointer' }}>Treatments</span>
            <span style={{ cursor: 'pointer' }}>Platform</span>
            <span style={{ cursor: 'pointer' }}>Science</span>
            <span onClick={() => nav('pricing')} style={{ cursor: 'pointer' }}>Pricing</span>
          </nav>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 10, fontSize: 12, color: C.ink60 }}>
            <span onClick={() => nav('dashboard')} style={{ cursor: 'pointer' }}>Sign in</span>
            <span onClick={() => nav('intake')} style={{ padding: '8px 14px', background: C.ink, color: C.paper, borderRadius: 999, fontWeight: 500, cursor: 'pointer' }}>Start →</span>
          </div>
        </div>

        {/* breadcrumb */}
        <div style={{ padding: '18px 36px', fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>
          TREATMENTS → WEIGHT LOSS → GLP-1 → FOUNDAYO
        </div>

        {/* hero */}
        <div style={{ padding: '36px 36px 60px', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 56, alignItems: 'start' }}>
          <div>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 12px', border: `1px solid ${C.ink08}`, background: C.bone, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink80 }}>
              <span style={{ color: accent }}>●</span> FDA-APPROVED · FIRST ORAL SEMAGLUTIDE
            </span>
            <h1 style={{ margin: '22px 0 0', fontWeight: 500, letterSpacing: '-0.04em', fontSize: 84, lineHeight: 0.92, textWrap: 'balance' }}>
              Foundayo<sup style={{ fontSize: 18, verticalAlign: 'top', color: C.ink40 }}>™</sup><br/>
              <span style={{ fontStyle: 'italic', color: accent, fontWeight: 400 }}>A pill.</span>
              <span style={{ color: C.ink60 }}> Not a shot.</span>
            </h1>
            <p style={{ marginTop: 26, fontSize: 19, lineHeight: 1.5, color: C.ink60, maxWidth: 480 }}>
              Daily oral semaglutide, prescribed by Clyne physicians, delivered monthly.
              Same active molecule as Ozempic® — no needles.
            </p>

            {/* price + CTA block */}
            <div style={{ marginTop: 36, padding: 24, background: C.bone, border: `1px solid ${C.ink08}` }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 16 }}>
                <div style={{ fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>$149</div>
                <div>
                  <div style={{ fontSize: 14, color: C.ink80 }}>per month</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40, marginTop: 2 }}>FSA / HSA · CANCEL ANY TIME</div>
                </div>
                <span style={{ marginLeft: 'auto', padding: '4px 10px', background: `${accent}20`, color: C.tealDeep, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em' }}>
                  −34% vs. RO
                </span>
              </div>
              <div style={{ marginTop: 20, display: 'flex', gap: 10 }}>
                <button style={{ flex: 1, padding: '16px 22px', background: C.ink, color: C.paper, border: 'none', fontSize: 15, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  Check if I qualify <span>→</span>
                </button>
                <button style={{ padding: '16px 22px', background: 'transparent', color: C.ink, border: `1px solid ${C.ink20}`, fontSize: 15, cursor: 'pointer' }}>
                  Ask Clyne AI
                </button>
              </div>
            </div>

            {/* trust row */}
            <div style={{ marginTop: 24, display: 'flex', gap: 24, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>
              <span>✓ FDA-APPROVED</span><span>✓ LEGITSCRIPT</span><span>✓ HIPAA</span><span>✓ 50-STATE LIC.</span>
            </div>
          </div>

          {/* product visual */}
          <div style={{ aspectRatio: '4/5', background: `linear-gradient(160deg, ${C.tealMist}, ${C.sand})`, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, background: `repeating-linear-gradient(135deg, transparent 0 60px, rgba(47,164,160,0.06) 60px 61px)` }}/>
            {/* pill bottle placeholder */}
            <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', width: 180, height: 280, background: C.paper, border: `1px solid ${C.ink08}`, borderRadius: '16px 16px 10px 10px', boxShadow: '0 40px 60px -20px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column' }}>
              <div style={{ height: 60, background: accent, borderRadius: '16px 16px 0 0' }}/>
              <div style={{ flex: 1, padding: 18, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 8, letterSpacing: '0.2em', color: C.ink40 }}>RX · 30 CT</div>
                <div style={{ marginTop: 6, fontSize: 22, fontWeight: 600, letterSpacing: '-0.03em', color: C.ink }}>foundayo<sup style={{ fontSize: 8 }}>™</sup></div>
                <div style={{ marginTop: 4, fontSize: 10, color: C.ink60 }}>oral semaglutide</div>
                <div style={{ marginTop: 14, width: '100%', height: 1, background: C.ink08 }}/>
                <div style={{ marginTop: 14, fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40 }}>
                  7 MG · DAILY
                </div>
              </div>
            </div>
            <div style={{ position: 'absolute', bottom: 18, right: 18, fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40 }}>
              SHOT · RX-104
            </div>
          </div>
        </div>

        {/* section: clinical tabs */}
        <div style={{ padding: '72px 36px', background: C.bone, borderTop: `1px solid ${C.ink08}` }}>
          <M>CLINICAL EVIDENCE</M>
          <h2 style={{ marginTop: 14, fontWeight: 500, letterSpacing: '-0.035em', fontSize: 56, lineHeight: 1, textWrap: 'balance' }}>
            Real trial data. No cherry picking.
          </h2>
          <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
            {[
              { v: '−14.9%', l: 'MEAN WEIGHT LOSS', sub: 'at 68 wk' },
              { v: '6,800', l: 'TRIAL PARTICIPANTS', sub: 'PIONEER 6' },
              { v: '−0.8', l: 'A1C REDUCTION', sub: 'vs. baseline' },
              { v: '12 wk', l: 'TO 50% OF RESULT', sub: 'median responder' },
            ].map(k => (
              <div key={k.l} style={{ padding: 22, background: C.paper, border: `1px solid ${C.ink08}` }}>
                <div style={{ fontSize: 48, fontWeight: 500, letterSpacing: '-0.03em', color: accent, lineHeight: 1 }}>{k.v}</div>
                <div style={{ marginTop: 14, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink80 }}>{k.l}</div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: C.ink40, marginTop: 3 }}>{k.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* reviews */}
        <div style={{ padding: '72px 36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 32 }}>
            <div>
              <M>MEMBER REVIEWS · N=1,204</M>
              <h2 style={{ marginTop: 10, fontWeight: 500, letterSpacing: '-0.035em', fontSize: 48, lineHeight: 1 }}>
                4.8 <span style={{ color: accent }}>★★★★★</span>
              </h2>
            </div>
            <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: C.ink60 }}>SEE ALL →</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 0, border: `1px solid ${C.ink08}` }}>
            {[
              { n: 'Maya S.', w: '−18 lb in 9 wk', q: 'The pill means I can travel without an insulated bag. That alone sold me.' },
              { n: 'Dan R.', w: '−22 lb in 14 wk', q: 'Clyne AI flagged a dose change two days before my doctor messaged me. Unreal.' },
              { n: 'Priya V.', w: '−11 lb in 6 wk', q: 'Less nausea than my friend on injections. Adjusted my morning routine and zero side effects now.' },
            ].map((r, i) => (
              <div key={i} style={{ padding: 24, borderRight: i < 2 ? `1px solid ${C.ink08}` : 'none' }}>
                <div style={{ color: accent, fontSize: 14 }}>★★★★★</div>
                <div style={{ marginTop: 14, fontSize: 18, letterSpacing: '-0.01em', lineHeight: 1.4, textWrap: 'pretty' }}>"{r.q}"</div>
                <div style={{ marginTop: 20, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: C.ink60 }}>{r.n.toUpperCase()} · {r.w.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ stub */}
        <div style={{ padding: '72px 36px', background: C.ink, color: C.paper }}>
          <M style={{ color: 'rgba(255,255,255,0.5)' }}>COMMON QUESTIONS</M>
          <div style={{ marginTop: 20 }}>
            {[
              'Is oral semaglutide as effective as injections?',
              'What are the common side effects?',
              'How is Foundayo priced vs. Ozempic / Wegovy?',
              'Will my insurance cover this?',
            ].map((q, i) => (
              <div key={q} style={{ padding: '22px 0', borderTop: i === 0 ? `1px solid rgba(255,255,255,0.1)` : 'none', borderBottom: `1px solid rgba(255,255,255,0.1)`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 22, letterSpacing: '-0.02em' }}>{q}</span>
                <span style={{ color: accent, fontSize: 22 }}>+</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // INTAKE FLOW — 4 small steps
  // ============================================================
  function IntakeStep({ n, total, title, body, accent = C.teal, onPrev, onNext, isLast }) {
    const prev = onPrev || (() => {});
    const next = onNext || (() => {});
    return (
      <div style={{ height: '100%', background: C.paper, padding: 36, display: 'flex', flexDirection: 'column', fontFamily: "'Geist', sans-serif" }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em', color: C.ink40 }}>
            INTAKE · STEP {n} OF {total}
          </span>
          <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: accent }}>CLYNE AI ASSISTED</span>
        </div>
        {/* progress */}
        <div style={{ marginTop: 14, height: 3, background: C.ink08 }}>
          <div style={{ width: `${(n / total) * 100}%`, height: '100%', background: accent, transition: 'width 0.3s' }}/>
        </div>
        <h2 style={{ marginTop: 28, fontWeight: 500, letterSpacing: '-0.035em', fontSize: 38, lineHeight: 1.05, textWrap: 'balance' }}>
          {title}
        </h2>
        <div style={{ marginTop: 28, flex: 1 }}>
          {body}
        </div>
        <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span onClick={prev} style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: C.ink60, cursor: 'pointer' }}>← BACK</span>
          <button onClick={next} style={{ padding: '14px 24px', background: C.ink, color: C.paper, border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            {isLast ? 'Submit to physician →' : 'Continue →'}
          </button>
        </div>
      </div>
    );
  }

  function IntakeGoal({ onPrev, onNext } = {}) {
    return (
      <IntakeStep n={1} total={14} title="What brings you to Clyne?" onPrev={onPrev} onNext={onNext}
        body={
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
            {[
              { t: 'Lose weight', s: 'GLP-1, diet, metabolic', sel: true },
              { t: 'Hair regrowth', s: 'Finasteride, minoxidil' },
              { t: 'Sexual wellness', s: 'ED, libido, performance' },
              { t: 'Longevity', s: 'NAD+, peptides, labs' },
            ].map(o => (
              <div key={o.t} style={{
                padding: 18, border: o.sel ? `1.5px solid ${C.teal}` : `1px solid ${C.ink08}`,
                background: o.sel ? `${C.teal}10` : C.paper,
                cursor: 'pointer',
              }}>
                <div style={{ fontSize: 18, fontWeight: 500, letterSpacing: '-0.02em' }}>{o.t}</div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.1em', color: C.ink40, marginTop: 6 }}>
                  {o.s.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        }
      />
    );
  }

  function IntakeMetrics({ onPrev, onNext } = {}) {
    return (
      <IntakeStep n={3} total={14} title="Where are you starting from?" onPrev={onPrev} onNext={onNext}
        body={
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18 }}>
            {[
              { l: 'HEIGHT', v: "5'6\"", sub: '168 cm' },
              { l: 'WEIGHT', v: '194 lb', sub: '88 kg' },
              { l: 'AGE', v: '34', sub: 'NON-PREGNANT' },
              { l: 'BMI', v: '31.3', sub: 'OBESE CLASS I', hi: true },
            ].map(f => (
              <div key={f.l} style={{ padding: 20, border: `1px solid ${C.ink08}`, background: C.bone }}>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em', color: C.ink40 }}>{f.l}</div>
                <div style={{ marginTop: 10, fontSize: 32, fontWeight: 500, letterSpacing: '-0.03em', color: f.hi ? C.teal : C.ink }}>{f.v}</div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: C.ink40, marginTop: 3 }}>{f.sub}</div>
              </div>
            ))}
          </div>
        }
      />
    );
  }

  function IntakeHistory({ onPrev, onNext } = {}) {
    return (
      <IntakeStep n={7} total={14} title="Anything our physicians should know?" onPrev={onPrev} onNext={onNext}
        body={
          <div>
            <textarea readOnly style={{
              width: '100%', height: 140, padding: 16, border: `1px solid ${C.ink08}`,
              background: C.paper, fontFamily: "'Geist', sans-serif", fontSize: 15, color: C.ink,
              lineHeight: 1.55, resize: 'none',
            }} value={"I've tried low-carb twice and kept ~70% off for a year. Recently plateaued. Had mild nausea on metformin — tolerable. No thyroid history."}/>
            <div style={{ marginTop: 16, padding: 14, background: `${C.teal}10`, border: `1px solid ${C.teal}30`, display: 'flex', gap: 12, alignItems: 'start' }}>
              <div style={{ color: C.teal, fontSize: 14 }}>✦</div>
              <div style={{ fontSize: 13, color: C.ink80, lineHeight: 1.5 }}>
                <b>Clyne AI:</b> Noted metformin tolerance and low-carb adherence. I'll pre-flag oral semaglutide for Dr. Chen — lower GI side-effect profile.
              </div>
            </div>
          </div>
        }
      />
    );
  }

  function IntakeReview({ onPrev, onNext } = {}) {
    return (
      <IntakeStep n={14} total={14} title="Review & submit to your physician." onPrev={onPrev} onNext={onNext} isLast
        body={
          <div>
            <div style={{ border: `1px solid ${C.ink08}`, padding: 20 }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.16em', color: C.ink40 }}>SUMMARY · AI-GENERATED</div>
              <div style={{ marginTop: 10, fontSize: 16, lineHeight: 1.55, color: C.ink, textWrap: 'pretty' }}>
                34F, BMI 31.3, goal 25 lb loss. No contraindicated meds. Past success with low-carb suggests behavioral readiness. Recommending <b>oral semaglutide, 3 mg → 7 mg</b> with month-1 check-in.
              </div>
              <div style={{ marginTop: 16, display: 'flex', gap: 8, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>
                <span style={{ padding: '4px 8px', background: C.bone, border: `1px solid ${C.ink08}` }}>GLP-1 CANDIDATE</span>
                <span style={{ padding: '4px 8px', background: C.bone, border: `1px solid ${C.ink08}` }}>LAB-OPTIONAL</span>
                <span style={{ padding: '4px 8px', background: C.bone, border: `1px solid ${C.ink08}` }}>ROUTINE REVIEW</span>
              </div>
            </div>
            <div style={{ marginTop: 14, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>
              SUBMISSION → DR. AMARA CHEN · NC LIC #40221 · RESPONDS WITHIN 1 HR
            </div>
          </div>
        }
      />
    );
  }

  // ============================================================
  // MOBILE APP SCREENS
  // ============================================================
  function Phone({ children, time = '9:41', statusColor = C.ink }) {
    return (
      <div style={{ height: '100%', background: C.bone, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}>
        <div style={{
          width: 360, aspectRatio: '9/19', borderRadius: 40, background: '#000',
          padding: 10, boxShadow: '0 40px 80px -20px rgba(0,0,0,0.3), inset 0 0 0 1px rgba(255,255,255,0.1)',
          position: 'relative',
        }}>
          <div style={{ width: '100%', height: '100%', borderRadius: 32, overflow: 'hidden', background: C.paper, position: 'relative', display: 'flex', flexDirection: 'column' }}>
            {/* status bar */}
            <div style={{
              padding: '12px 24px 6px', display: 'flex', justifyContent: 'space-between',
              fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 600, color: statusColor,
            }}>
              <span>{time}</span>
              <span style={{ display: 'inline-flex', gap: 5, alignItems: 'center' }}>
                <span>●●●●</span><span>100%</span>
              </span>
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              {children}
            </div>
          </div>
          {/* notch */}
          <div style={{
            position: 'absolute', top: 16, left: '50%', transform: 'translateX(-50%)',
            width: 100, height: 30, background: '#000', borderRadius: 20,
          }}/>
        </div>
      </div>
    );
  }

  function MobileHome() {
    return (
      <Phone>
        <div style={{ padding: '16px 20px', fontFamily: "'Geist', sans-serif", height: '100%', display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>GOOD MORNING, MAYA</div>
          <h1 style={{ marginTop: 6, fontWeight: 500, letterSpacing: '-0.03em', fontSize: 34, lineHeight: 1.05, textWrap: 'balance' }}>
            Day <span style={{ color: C.teal }}>24</span> of your plan.
          </h1>
          {/* today's dose */}
          <div style={{ marginTop: 18, padding: 16, background: C.ink, color: C.paper, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 40, height: 40, borderRadius: 999, background: C.teal, color: C.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>⎈</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>Take Foundayo 7 mg</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)', marginTop: 2 }}>WITH BREAKFAST · 8:00 AM</div>
            </div>
            <div style={{ width: 28, height: 28, borderRadius: 999, border: `1.5px solid ${C.teal}` }}/>
          </div>
          {/* coach card */}
          <div style={{ marginTop: 12, padding: 16, background: C.bone, border: `1px solid ${C.ink08}` }}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.teal }}>✦ CLYNE AI · 6:14 AM</div>
            <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.45, letterSpacing: '-0.01em' }}>
              Sleep was light last night. Skip the PM coffee today — I'll remind you at 1pm.
            </div>
          </div>
          {/* stat pair */}
          <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            <div style={{ padding: 14, background: C.paper, border: `1px solid ${C.ink08}` }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40 }}>WEIGHT</div>
              <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 4 }}>188.4 <span style={{ fontSize: 10, color: C.ink40 }}>lb</span></div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.1em', color: C.teal, marginTop: 2 }}>↓ 5.6 LB</div>
            </div>
            <div style={{ padding: 14, background: C.paper, border: `1px solid ${C.ink08}` }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40 }}>STREAK</div>
              <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 4 }}>23 <span style={{ fontSize: 10, color: C.ink40 }}>days</span></div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.1em', color: C.ink60, marginTop: 2 }}>PERFECT</div>
            </div>
          </div>
          {/* actions */}
          <div style={{ marginTop: 14, fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40 }}>TODAY</div>
          {[
            { t: 'Check in · how do you feel?', s: '1 MIN · 6AM' },
            { t: 'Message Dr. Chen', s: 'DRAFTED BY CLYNE AI' },
            { t: 'Lab retest reminder', s: 'IN 4 WEEKS' },
          ].map(a => (
            <div key={a.t} style={{ padding: '12px 0', borderBottom: `1px solid ${C.ink08}`, display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 8, height: 8, background: C.teal, borderRadius: 999 }}/>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13 }}>{a.t}</div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.12em', color: C.ink40, marginTop: 2 }}>{a.s}</div>
              </div>
              <span style={{ color: C.ink40 }}>›</span>
            </div>
          ))}
          {/* tab bar */}
          <div style={{ marginTop: 'auto', paddingTop: 14, display: 'flex', justifyContent: 'space-around', borderTop: `1px solid ${C.ink08}`, fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.12em' }}>
            {['TODAY', 'CHAT', 'LABS', 'CARE'].map((t, i) => (
              <span key={t} style={{ color: i === 0 ? C.teal : C.ink40, fontWeight: i === 0 ? 500 : 400 }}>{t}</span>
            ))}
          </div>
        </div>
      </Phone>
    );
  }

  function MobilePush() {
    return (
      <Phone time="6:14">
        <div style={{ padding: 14, height: '100%', background: `linear-gradient(180deg, ${C.tealMist}, ${C.bone})`, fontFamily: "'Geist', sans-serif" }}>
          <div style={{ textAlign: 'center', fontSize: 42, fontWeight: 200, letterSpacing: '-0.03em', color: C.ink, marginTop: 18 }}>
            Monday
          </div>
          <div style={{ textAlign: 'center', fontSize: 82, fontWeight: 200, letterSpacing: '-0.04em', color: C.ink, lineHeight: 1 }}>6:14</div>

          {/* notification */}
          <div style={{ marginTop: 50, padding: 12, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)', borderRadius: 16, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ width: 30, height: 30, borderRadius: 7, background: C.ink, color: C.teal, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>✦</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: C.ink60 }}>
                  <b style={{ color: C.ink, fontWeight: 600 }}>CLYNE</b>
                  <span>now</span>
                </div>
                <div style={{ marginTop: 2, fontSize: 13, fontWeight: 500, letterSpacing: '-0.01em' }}>Good morning, Maya.</div>
                <div style={{ marginTop: 2, fontSize: 12, color: C.ink80, lineHeight: 1.35 }}>
                  Your dose is ready. Sleep was light — skip the PM coffee today. Tap for your daily brief.
                </div>
              </div>
            </div>
          </div>

          {/* secondary notification */}
          <div style={{ marginTop: 10, padding: 10, background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(14px)', borderRadius: 14, opacity: 0.7 }}>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <div style={{ width: 26, height: 26, borderRadius: 6, background: '#1d6f6c', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: C.paper }}>Rx</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 10, color: C.ink60 }}><b style={{ color: C.ink }}>PHARMACY</b> · yesterday</div>
                <div style={{ fontSize: 12 }}>Your next shipment arrives Thursday.</div>
              </div>
            </div>
          </div>
        </div>
      </Phone>
    );
  }

  // ============================================================
  // EMAIL TEMPLATES
  // ============================================================
  function EmailShell({ subject, children }) {
    return (
      <div style={{ height: '100%', background: '#E7E4DE', padding: 40, fontFamily: "'Geist', sans-serif", overflow: 'auto' }}>
        <div style={{ maxWidth: 540, margin: '0 auto', background: C.paper, border: `1px solid ${C.ink08}`, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.08)' }}>
          {/* email header */}
          <div style={{ padding: '10px 20px', borderBottom: `1px solid ${C.ink08}`, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.1em', color: C.ink60, display: 'flex', justifyContent: 'space-between' }}>
            <span>FROM: CARE@CLYNE.COM</span><span>TUE 8:42 AM</span>
          </div>
          <div style={{ padding: '20px 28px 8px' }}>
            <div style={{ fontSize: 11, color: C.ink40, fontFamily: "'Geist Mono', monospace", letterSpacing: '0.14em' }}>SUBJECT</div>
            <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 4 }}>{subject}</div>
          </div>
          <div style={{ padding: '12px 28px 36px' }}>
            {children}
          </div>
          <div style={{ padding: '18px 28px', background: C.bone, borderTop: `1px solid ${C.ink08}`, fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.1em', color: C.ink60 }}>
            CLYNE HEALTH · 50 STATES · HIPAA · UNSUBSCRIBE
          </div>
        </div>
      </div>
    );
  }

  function EmailReceipt() {
    return (
      <EmailShell subject="Your first Foundayo ship date: Thu, Nov 14">
        <p style={{ fontSize: 14, lineHeight: 1.55, color: C.ink80 }}>
          Hi Maya — Dr. Chen approved your intake. Your first 30-day supply ships tomorrow from Clyne's Raleigh pharmacy.
        </p>
        <div style={{ marginTop: 22, padding: 18, background: C.bone, border: `1px solid ${C.ink08}` }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>ORDER · RX-104-77821</div>
          <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span>Foundayo™ · 7 mg · 30 ct</span><span>$149.00</span>
          </div>
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span>Shipping · 2-day FedEx</span><span>Free</span>
          </div>
          <div style={{ marginTop: 6, display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
            <span>FSA reimbursement (50%)</span><span>−$74.50</span>
          </div>
          <div style={{ marginTop: 10, paddingTop: 10, borderTop: `1px solid ${C.ink08}`, display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 500 }}>
            <span>Total</span><span>$74.50</span>
          </div>
        </div>
        <div style={{ marginTop: 18, padding: 14, background: `${C.teal}10`, border: `1px solid ${C.teal}40` }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.tealDeep }}>✦ CLYNE AI</div>
          <div style={{ fontSize: 13, marginTop: 4, color: C.ink }}>
            "Starting Monday works great — I'll set your first dose reminder for 8am. Expect mild nausea day 2–3; that's normal."
          </div>
        </div>
        <div style={{ marginTop: 18 }}>
          <span style={{ display: 'inline-block', padding: '10px 16px', background: C.ink, color: C.paper, fontSize: 13, fontWeight: 500 }}>Open Clyne app →</span>
        </div>
      </EmailShell>
    );
  }

  function EmailDigest() {
    return (
      <EmailShell subject="Week 4 of your plan · you're tracking ahead">
        <div style={{ fontSize: 13, color: C.ink60 }}>WEEKLY BRIEF · NOV 10 — NOV 16</div>
        <h2 style={{ marginTop: 12, fontSize: 28, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
          Strong week, Maya. <span style={{ color: C.teal, fontStyle: 'italic' }}>Keep going.</span>
        </h2>
        <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
          {[['−5.6 LB', 'WEEK OVER WK'], ['94%', 'DOSE ADHERENCE'], ['A−', 'AI RESPONSE SCORE']].map(([v, l]) => (
            <div key={l} style={{ padding: 14, border: `1px solid ${C.ink08}` }}>
              <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', color: C.teal }}>{v}</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40, marginTop: 4 }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, fontSize: 14, lineHeight: 1.6, color: C.ink80 }}>
          Your weight is trending 8% faster than predicted at week 4. Appetite scores dropped from 6 → 4. Sleep is the only amber — average 6h38. We're pushing a bedtime nudge starting Tuesday.
        </div>
        <div style={{ marginTop: 20, padding: 14, background: C.bone, fontSize: 13 }}>
          <b>What I've queued for Dr. Chen's Friday review:</b> a hold at 7mg for an extra week (based on nausea pattern), plus a HbA1c retest in 4 weeks.
        </div>
      </EmailShell>
    );
  }

  // ============================================================
  // PHYSICIAN PORTAL
  // ============================================================
  function PhysicianPortal() {
    const queue = [
      { n: 'Maya S.', age: '34F', path: 'GLP-1 · NEW INTAKE', risk: 'LOW', wait: '02 min', ai: 'Fit, lab-optional.' },
      { n: 'Dan R.', age: '51M', path: 'GLP-1 · DOSE ESCALATE', risk: 'LOW', wait: '08 min', ai: 'Wk 6. Plateau. Propose 14mg.' },
      { n: 'Priya V.', age: '29F', path: 'HAIR · REFILL', risk: 'LOW', wait: '14 min', ai: 'No changes since Q3.' },
      { n: 'Anon #42', age: '47M', path: 'GLP-1 · NEW INTAKE', risk: 'REVIEW', wait: '22 min', ai: 'History of pancreatitis. Flag.' },
      { n: 'Sam O.', age: '38F', path: 'LONGEVITY · LABS', risk: 'LOW', wait: '31 min', ai: 'Vit D low (28). Supplement.' },
    ];
    return (
      <div style={{ height: '100%', background: '#0A0E0E', color: C.paper, fontFamily: "'Geist', sans-serif", display: 'flex', flexDirection: 'column' }}>
        {/* top bar */}
        <div style={{ padding: '14px 24px', borderBottom: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', gap: 18 }}>
          <span style={{ fontWeight: 600, letterSpacing: '-0.05em', fontSize: 18 }}>clyne<sup style={{ fontSize: 8 }}>™</sup> <span style={{ color: C.teal, fontWeight: 400, marginLeft: 6 }}>/ physician</span></span>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.5)' }}>DR. AMARA CHEN · NC</div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 14, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
            <span>Queue</span><span>Inbox</span><span>Patients</span><span>Schedule</span>
          </div>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: `linear-gradient(135deg, ${C.teal}, ${C.tealDeep})` }}/>
        </div>

        {/* hero queue stats */}
        <div style={{ padding: '22px 24px', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
          {[
            { v: '5', l: 'IN YOUR QUEUE', sub: '4 ROUTINE · 1 REVIEW' },
            { v: '3.2 min', l: 'AVG TIME TO SIGNOFF', sub: 'TODAY' },
            { v: '12', l: 'SIGNED OFF TODAY', sub: '92% AI-PRE-APPROVED' },
            { v: 'LOW', l: 'COGNITIVE LOAD', sub: 'YOU\'RE IN FLOW' },
          ].map((k, i) => (
            <div key={k.l} style={{ padding: 4 }}>
              <div style={{ fontSize: 30, fontWeight: 500, letterSpacing: '-0.03em', color: i === 3 ? '#22C55E' : C.paper }}>{k.v}</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.teal, marginTop: 4 }}>{k.l}</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.4)', marginTop: 2 }}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* queue */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <div style={{ padding: '12px 24px', fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.4)' }}>REVIEW QUEUE · PRE-SUMMARIZED BY CLYNE AI</div>
          {queue.map((p, i) => (
            <div key={p.n} style={{
              padding: '16px 24px', borderTop: i === 0 ? '1px solid rgba(255,255,255,0.08)' : 'none',
              borderBottom: '1px solid rgba(255,255,255,0.08)',
              display: 'grid', gridTemplateColumns: '44px 150px 180px 80px 1fr 100px',
              alignItems: 'center', gap: 16,
              background: i === 0 ? 'rgba(47,164,160,0.08)' : 'transparent',
            }}>
              <div style={{ width: 38, height: 38, borderRadius: 999, background: 'rgba(255,255,255,0.08)' }}/>
              <div>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{p.n}</div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)' }}>{p.age}</div>
              </div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.65)' }}>{p.path}</div>
              <span style={{
                padding: '3px 8px', fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em',
                color: p.risk === 'REVIEW' ? '#FBBF24' : '#22C55E',
                border: `1px solid ${p.risk === 'REVIEW' ? '#FBBF24' : '#22C55E'}40`,
              }}>{p.risk}</span>
              <div style={{ fontSize: 13, color: C.paper, display: 'flex', gap: 8, alignItems: 'center' }}>
                <span style={{ color: C.teal }}>✦</span> {p.ai}
              </div>
              <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
                {p.risk === 'LOW'
                  ? <span style={{ padding: '6px 12px', background: C.teal, color: C.ink, fontSize: 12, fontWeight: 500 }}>Sign off</span>
                  : <span style={{ padding: '6px 12px', background: 'transparent', color: '#FBBF24', border: '1px solid #FBBF24', fontSize: 12 }}>Review</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ============================================================
  // PRICING PAGE
  // ============================================================
  function PricingPage({ accent = C.teal, onNav }) {
    const nav = onNav || (() => {});
    const tiers = [
      { t: 'Starter', p: '$0', sub: 'Pay only for meds', bullets: ['Clyne AI chat', 'All treatment categories', 'Free physician review'], cta: 'Start free' },
      { t: 'Member', p: '$24', sub: 'per month', bullets: ['Everything in Starter', 'Free lab kit per qtr', 'Priority physician (<1 hr)', 'Treatment-aware dashboard', 'Dose coach + radar'], cta: 'Start 14-day free', hi: true },
      { t: 'Concierge', p: '$199', sub: 'per month', bullets: ['Everything in Member', 'Named endocrinologist', 'Quarterly care summit', 'Prescription concierge'], cta: 'Request invite' },
    ];
    return (
      <div style={{ background: C.paper, color: C.ink, padding: 0, fontFamily: "'Geist', sans-serif" }}>
        {/* sticky nav */}
        <div style={{ padding: '16px 36px', borderBottom: `1px solid ${C.ink08}`, display: 'flex', alignItems: 'center', gap: 24, position: 'sticky', top: 0, background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(18px)', zIndex: 40 }}>
          <span onClick={() => nav('home')} style={{ fontWeight: 600, letterSpacing: '-0.05em', fontSize: 20, cursor: 'pointer' }}>clyne<sup style={{ fontSize: 9, verticalAlign: 'top' }}>™</sup></span>
          <span style={{ flex: 1 }}/>
          <span onClick={() => nav('chat')} style={{ padding: '8px 14px', background: C.ink, color: C.paper, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>Ask Clyne AI →</span>
        </div>
        <div style={{ padding: '72px 36px 48px', textAlign: 'center' }}>
          <M style={{ color: accent }}>PRICING · NO GOTCHAS</M>
          <h1 style={{ marginTop: 14, fontWeight: 500, letterSpacing: '-0.04em', fontSize: 78, lineHeight: 0.95, textWrap: 'balance' }}>
            Pay for <span style={{ fontStyle: 'italic', color: accent }}>meds.</span><br/>Everything else is included.
          </h1>
          <p style={{ marginTop: 18, fontSize: 18, color: C.ink60, maxWidth: 560, margin: '18px auto 0', lineHeight: 1.5 }}>
            Most telehealth brands charge you to talk to a doctor. We charge you for the prescription — and only the prescription.
          </p>
        </div>
        <div style={{ padding: '0 36px 72px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {tiers.map(t => (
              <div key={t.t} style={{
                padding: 28, position: 'relative',
                background: t.hi ? C.ink : C.paper,
                color: t.hi ? C.paper : C.ink,
                border: t.hi ? 'none' : `1px solid ${C.ink08}`,
                boxShadow: t.hi ? `0 30px 60px -20px rgba(0,0,0,0.25)` : 'none',
                transform: t.hi ? 'translateY(-20px)' : 'none',
              }}>
                {t.hi && <div style={{ position: 'absolute', top: -12, left: 28, padding: '4px 10px', background: accent, color: C.ink, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em' }}>MOST POPULAR</div>}
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.16em', color: t.hi ? accent : C.ink60 }}>{t.t.toUpperCase()}</div>
                <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                  <div style={{ fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>{t.p}</div>
                  <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: t.hi ? 'rgba(255,255,255,0.5)' : C.ink40 }}>{t.sub.toUpperCase()}</div>
                </div>
                <div style={{ marginTop: 22, display: 'grid', gap: 10 }}>
                  {t.bullets.map(b => (
                    <div key={b} style={{ display: 'flex', gap: 10, alignItems: 'start', fontSize: 14, lineHeight: 1.45, color: t.hi ? 'rgba(255,255,255,0.85)' : C.ink80 }}>
                      <span style={{ color: accent, fontSize: 12, marginTop: 2 }}>✓</span>
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
                <button style={{
                  marginTop: 28, width: '100%', padding: '14px 16px',
                  background: t.hi ? accent : C.ink, color: t.hi ? C.ink : C.paper,
                  border: 'none', fontSize: 14, fontWeight: 500, cursor: 'pointer',
                }}>{t.cta} →</button>
              </div>
            ))}
          </div>
        </div>
        {/* treatment price table */}
        <div style={{ padding: '56px 36px', background: C.bone, borderTop: `1px solid ${C.ink08}` }}>
          <M>TREATMENT PRICES</M>
          <h2 style={{ marginTop: 10, fontWeight: 500, letterSpacing: '-0.035em', fontSize: 40, lineHeight: 1 }}>
            One price. No coupons.
          </h2>
          <div style={{ marginTop: 28, background: C.paper, border: `1px solid ${C.ink08}` }}>
            {[
              { t: 'Foundayo™ · Oral GLP-1', p: '$149/mo', note: 'vs. Ro $229 · LillyDirect $349' },
              { t: 'Wegovy® · Injectable', p: '$1,350/mo', note: 'insurance often covers' },
              { t: 'Hair regrowth (finasteride + minoxidil)', p: '$22/mo', note: '' },
              { t: 'Sexual wellness (sildenafil 50mg · 8ct)', p: '$12/mo', note: '' },
              { t: 'Longevity stack (NAD+, peptide)', p: '$89/mo', note: '' },
              { t: 'Quarterly lab panel (25 markers)', p: '$89', note: 'free on Member' },
            ].map((r, i) => (
              <div key={r.t} style={{ display: 'grid', gridTemplateColumns: '1.5fr 0.5fr 1fr', padding: '18px 22px', borderTop: i === 0 ? 'none' : `1px solid ${C.ink08}`, alignItems: 'center' }}>
                <div style={{ fontSize: 16, fontWeight: 500, letterSpacing: '-0.01em' }}>{r.t}</div>
                <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, fontWeight: 500, color: accent, textAlign: 'right' }}>{r.p}</div>
                <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: C.ink40, textAlign: 'right' }}>{r.note.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // ERROR / EMPTY STATES
  // ============================================================
  function EmptyLabs() {
    return (
      <div style={{ height: '100%', background: C.paper, padding: 44, display: 'flex', flexDirection: 'column', fontFamily: "'Geist', sans-serif" }}>
        <M>DASHBOARD / LABS</M>
        <h2 style={{ marginTop: 14, fontWeight: 500, letterSpacing: '-0.035em', fontSize: 44, lineHeight: 1 }}>No labs yet.</h2>
        <div style={{
          flex: 1, marginTop: 32, border: `1px dashed ${C.ink20}`,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, padding: 36, textAlign: 'center',
        }}>
          <div style={{ width: 64, height: 64, borderRadius: 999, background: C.bone, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `1px solid ${C.ink08}`, fontSize: 28 }}>ꝏ</div>
          <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', textWrap: 'balance', maxWidth: 400 }}>
            Once you complete your first lab kit, Clyne AI will translate every marker in plain English here.
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
            <button style={{ padding: '12px 18px', background: C.ink, color: C.paper, border: 'none', fontSize: 14 }}>Order lab kit · $0</button>
            <button style={{ padding: '12px 18px', background: 'transparent', color: C.ink, border: `1px solid ${C.ink20}`, fontSize: 14 }}>Upload existing</button>
          </div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.ink40, marginTop: 8 }}>
            HOME COLLECTION · NO LAB VISIT
          </div>
        </div>
      </div>
    );
  }

  function PausedState() {
    return (
      <div style={{ height: '100%', background: C.bone, padding: 44, display: 'flex', flexDirection: 'column', fontFamily: "'Geist', sans-serif" }}>
        <M>DASHBOARD · PAUSED</M>
        <div style={{
          marginTop: 20, padding: '20px 24px', background: '#FEF3C7', border: '1px solid #F59E0B40',
          display: 'flex', gap: 14, alignItems: 'center',
        }}>
          <div style={{ width: 32, height: 32, borderRadius: 999, background: '#F59E0B', color: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>!</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 500, letterSpacing: '-0.01em' }}>Your plan is paused. No shipments, no charges.</div>
            <div style={{ fontSize: 12, color: C.ink60, marginTop: 2 }}>Paused on Oct 12 · auto-resume in 3 weeks · cancel anytime</div>
          </div>
          <button style={{ padding: '10px 14px', background: C.ink, color: C.paper, border: 'none', fontSize: 13 }}>Resume now</button>
        </div>
        <div style={{
          flex: 1, marginTop: 20, padding: 28, background: C.paper, border: `1px solid ${C.ink08}`,
          display: 'flex', flexDirection: 'column', gap: 18,
        }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.teal }}>✦ CLYNE AI</div>
          <div style={{ fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', lineHeight: 1.25, textWrap: 'balance' }}>
            You paused on day 42 — right around your expected wk-6 plateau. That's normal, not failure.
          </div>
          <div style={{ fontSize: 14, color: C.ink60, lineHeight: 1.5 }}>
            Most responders break through within 14 days of resuming. When you're ready, I'll message Dr. Chen to preapprove restart — no new intake needed.
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 6 }}>
            <button style={{ padding: '10px 14px', background: C.teal, color: C.ink, border: 'none', fontSize: 13 }}>Resume & message Dr. Chen</button>
            <button style={{ padding: '10px 14px', background: 'transparent', color: C.ink, border: `1px solid ${C.ink20}`, fontSize: 13 }}>Talk to AI first</button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // LAB PANEL DETAIL (zoomed)
  // ============================================================
  function LabDetailBoard() {
    return (
      <div style={{ height: '100%', background: C.paper, padding: 36, fontFamily: "'Geist', sans-serif" }}>
        <M>LAB PANEL · HBA1C · Q4</M>
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'baseline', gap: 18 }}>
          <div style={{ fontSize: 96, fontWeight: 500, letterSpacing: '-0.04em', lineHeight: 1 }}>
            5.9<span style={{ fontSize: 28, color: C.ink40 }}>%</span>
          </div>
          <div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: '#22C55E' }}>✓ BACK IN RANGE</div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.12em', color: C.ink60, marginTop: 3 }}>−0.4 FROM Q3 · 3 QUARTERS</div>
          </div>
        </div>
        {/* range strip */}
        <div style={{ marginTop: 26 }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40, display: 'flex', justifyContent: 'space-between' }}>
            <span>4.0</span><span style={{ color: '#22C55E' }}>NORMAL 5.7</span><span style={{ color: '#F59E0B' }}>PRE-DIAB 6.5</span><span>9.0</span>
          </div>
          <div style={{ position: 'relative', marginTop: 4, height: 20 }}>
            <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, #22C55E 0 34%, #FBBF24 34% 50%, #EF4444 50% 100%)`, opacity: 0.85 }}/>
            <div style={{ position: 'absolute', top: -6, bottom: -6, left: `${((5.9 - 4) / 5) * 100}%`, width: 3, background: C.ink }}/>
            <div style={{ position: 'absolute', top: -20, left: `${((5.9 - 4) / 5) * 100}%`, transform: 'translateX(-50%)', fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.12em', color: C.ink }}>YOU</div>
          </div>
        </div>
        {/* sparkline */}
        <div style={{ marginTop: 28 }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: C.ink40 }}>TREND · 5 QUARTERS</div>
          <svg viewBox="0 0 480 120" style={{ width: '100%', marginTop: 6, height: 120 }}>
            <polyline points="20,30 120,34 220,42 320,54 420,72" fill="none" stroke={C.teal} strokeWidth="2"/>
            {[[20,30],[120,34],[220,42],[320,54],[420,72]].map(([x,y], i) => (
              <circle key={i} cx={x} cy={y} r={i === 4 ? 6 : 4} fill={i === 4 ? C.teal : C.paper} stroke={C.teal} strokeWidth="2"/>
            ))}
          </svg>
        </div>
        {/* AI note */}
        <div style={{ marginTop: 26, padding: 18, background: `${C.teal}10`, border: `1px solid ${C.teal}30` }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: C.tealDeep }}>✦ CLYNE AI · LAB TRANSLATOR</div>
          <div style={{ marginTop: 8, fontSize: 15, lineHeight: 1.5, color: C.ink }}>
            Your A1c dropped from 6.3 → 5.9 over 12 weeks of Foundayo — that's a meaningful, physiological shift, not just water weight. Dr. Chen will likely extend you at 7mg instead of escalating.
          </div>
        </div>
      </div>
    );
  }

  // ============================================================
  // EXPORT
  // ============================================================
  Object.assign(window, {
    ProductPage, IntakeGoal, IntakeMetrics, IntakeHistory, IntakeReview,
    MobileHome, MobilePush, EmailReceipt, EmailDigest,
    PhysicianPortal, PricingPage,
    EmptyLabs, PausedState, LabDetailBoard,
  });
})();
