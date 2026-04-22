import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

// Airport departures board metaphor

function Flap({ ch, big = false }: { ch: string; big?: boolean }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      width: big ? '1em' : '0.72em', height: big ? '1.08em' : '1em',
      background: '#141A1A', color: C.paper,
      marginRight: 2,
      boxShadow: 'inset 0 -1px 0 rgba(255,255,255,0.08), inset 0 1px 0 rgba(0,0,0,0.5)',
      position: 'relative',
    }}>
      <span style={{ position: 'relative', zIndex: 1 }}>{ch}</span>
      <span style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 1, background: 'rgba(0,0,0,0.55)', zIndex: 2 }} />
    </span>
  );
}

function FlapStr({ s, big = false }: { s: string; big?: boolean }) {
  return (
    <span style={{ fontFamily: FONT.mono, letterSpacing: 0, display: 'inline-flex', whiteSpace: 'pre' }}>
      {[...s].map((ch, i) =>
        ch === ' '
          ? <span key={i} style={{ width: big ? '0.5em' : '0.36em' }} />
          : <Flap key={i} ch={ch} big={big} />
      )}
    </span>
  );
}

const STEPS = [
  {
    n: '01', code: 'CLY · 001', sched: '00:00', actual: '00:00',
    gate: 'HOME', title: 'Tell Clyne AI what you want', stamp: 'DEPARTED', role: 'PATIENT',
    d: 'Describe your goal in your own words. Clyne AI maps it to a treatment path — no forms, no category dropdowns.',
    artifact: (accent: string) => (
      <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.1)`, padding: 16, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.4)' }}>CHAT · CLYNEHEALTH.COM</div>
        <div style={{ alignSelf: 'flex-end', background: accent, color: C.dark, padding: '8px 12px', fontFamily: FONT.sans, fontSize: 13.5, lineHeight: 1.4, maxWidth: '90%' }}>
          I want to lose 30 lbs without going to a clinic.
        </div>
        <div style={{ alignSelf: 'flex-start', background: 'rgba(255,255,255,0.08)', color: C.paper, padding: '8px 12px', fontFamily: FONT.sans, fontSize: 13.5, lineHeight: 1.4, maxWidth: '90%' }}>
          Got it. Based on your range, I'd short-list oral GLP-1. Let me run a 4-min intake.
        </div>
        <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.14em', color: accent, marginTop: 2 }}>
          ✦ ROUTED → WEIGHT LOSS / GLP-1
        </div>
      </div>
    ),
  },
  {
    n: '02', code: 'CLY · 007', sched: '00:07', actual: '00:04',
    gate: 'INTAKE', title: 'Focused intake', stamp: 'AHEAD -3m', role: 'CLYNE AI',
    d: 'An adaptive questionnaire that only asks what matters for your path. 40% shorter than a standard telehealth form.',
    artifact: (accent: string) => (
      <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.1)`, padding: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.4)' }}>INTAKE · Q 07 / 14</div>
          <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.14em', color: accent }}>3:42 REMAINING</div>
        </div>
        <div style={{ marginTop: 10, height: 2, background: 'rgba(255,255,255,0.08)' }}>
          <div style={{ width: '50%', height: '100%', background: accent }} />
        </div>
        <div style={{ marginTop: 16, fontFamily: FONT.sans, fontSize: 15, color: C.paper, letterSpacing: '-0.01em', lineHeight: 1.35 }}>
          Which of these have you tried before?
        </div>
        <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
          {[['Keto / low-carb', true], ['Wegovy', false], ['Intermittent fasting', true], ['Mounjaro', false]].map(([l, sel]) => (
            <div key={l as string} style={{
              padding: '8px 10px', fontFamily: FONT.sans, fontSize: 12,
              border: sel ? `1px solid ${accent}` : `1px solid rgba(255,255,255,0.12)`,
              color: sel ? accent : 'rgba(255,255,255,0.75)',
              background: sel ? `${accent}15` : 'transparent',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
            }}>
              <span>{l}</span>{sel && <span>✓</span>}
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    n: '03', code: 'CLY · 052', sched: '00:52', actual: '00:49',
    gate: 'ENDO · 12', title: 'A real physician reviews', stamp: 'E-SIGNED', role: 'US PHYSICIAN',
    d: 'A US-licensed doctor reads your intake, the AI summary, and your labs — then writes the script, edits, or asks you one thing.',
    artifact: (accent: string) => (
      <div style={{ background: C.paper, color: C.ink, padding: 16, border: `1px solid rgba(255,255,255,0.1)` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 999, background: `linear-gradient(135deg, ${accent}, ${C.tealDeep})`, flexShrink: 0 }} />
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT.sans, fontSize: 14, fontWeight: 500 }}>Dr. Amara Chen, MD</div>
            <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.14em', color: C.ink60 }}>ENDO · NC LIC #40221 · NOW</div>
          </div>
          <div style={{ width: 8, height: 8, borderRadius: 999, background: '#22C55E' }} />
        </div>
        <div style={{ marginTop: 14, padding: 12, background: C.bone, fontFamily: FONT.sans, fontSize: 13, lineHeight: 1.5 }}>
          "Approved. Starting at 3 mg. Read the AI intake — she's a clean fit. Will check in end of wk 2."
        </div>
        <div style={{ marginTop: 10, display: 'flex', justifyContent: 'space-between', fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>
          <span>✓ E-SIGNED · RX FOUNDAYO 3MG</span>
          <span style={{ color: accent }}>→ PHARMACY</span>
        </div>
      </div>
    ),
  },
  {
    n: '04', code: 'CLY · 201', sched: 'D+2 · 09:12', actual: 'D+2 · 09:12',
    gate: 'PHARMACY', title: 'Meds ship. Coach follows up.', stamp: 'ARRIVING', role: 'FULFILLMENT',
    d: 'Free ship from a licensed pharmacy. Your AI concierge monitors response weekly and escalates to your provider if needed.',
    artifact: (accent: string) => (
      <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid rgba(255,255,255,0.1)`, padding: 16 }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.4)' }}>FULFILLMENT · FEDEX 2-DAY</div>
        <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 44, height: 44, background: accent, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.dark, fontSize: 20 }}>⎈</div>
          <div>
            <div style={{ fontFamily: FONT.sans, fontSize: 14, fontWeight: 500, color: C.paper }}>Foundayo™ · 30-day</div>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.12em', color: 'rgba(255,255,255,0.5)' }}>LOT A7-2261 · DEA VERIFIED</div>
          </div>
        </div>
        <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 4 }}>
          {['RX', 'PACK', 'SHIP', 'ARRIVE'].map((l, i) => (
            <div key={l} style={{ flex: 1, textAlign: 'center', fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.14em', color: i < 3 ? accent : 'rgba(255,255,255,0.4)' }}>
              <div style={{ height: 2, background: i < 3 ? accent : 'rgba(255,255,255,0.1)' }} />
              <div style={{ marginTop: 6 }}>{l}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 16, fontFamily: FONT.sans, fontSize: 13, color: C.paper, lineHeight: 1.4 }}>
          AI Coach: <span style={{ color: 'rgba(255,255,255,0.6)' }}>"First pill Monday 8am with breakfast. I'll check in at day 4."</span>
        </div>
      </div>
    ),
  },
];

export function HowItWorks({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }).toUpperCase();

  return (
    <section style={{ padding: '0 0 120px', background: C.dark, color: C.paper, position: 'relative', overflow: 'hidden' }}>
      {/* ambient */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        background: `radial-gradient(ellipse 900px 500px at 80% 12%, ${accent}18, transparent 60%), radial-gradient(ellipse 700px 500px at 5% 90%, ${accent}0c, transparent 60%)`,
      }} />

      {/* Departures board header */}
      <div style={{
        position: 'relative', padding: '32px 28px 28px',
        borderBottom: `1px solid rgba(255,255,255,0.08)`,
        background: 'linear-gradient(180deg, #0F1515 0%, transparent 100%)',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 10px', background: accent, color: C.dark,
              fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', fontWeight: 500,
            }}>
              <span className="animate-pulse-clyne" style={{ width: 6, height: 6, borderRadius: 999, background: C.dark }} />
              LIVE · DEPARTURES
            </span>
            <span style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.45)' }}>
              CLYNE · TERMINAL A · {today}
            </span>
          </div>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.45)' }}>
            4 ON SCHEDULE · 0 DELAYED · 0 CANCELLED
          </div>
        </div>

        {/* Headline + countdown */}
        <div style={{ maxWidth: 1280, margin: '44px auto 24px', display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 48, alignItems: 'end' }}>
          <div>
            <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: accent }}>02 — HOW IT WORKS</div>
            <h2 style={{
              margin: '14px 0 0', fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.045em',
              fontSize: 'clamp(64px, 7vw, 112px)', lineHeight: 0.92, textWrap: 'balance' as 'balance',
            }}>
              From prompt<br />to prescription<br />in <span style={{ fontStyle: 'italic', color: accent }}>one hour.</span>
            </h2>
          </div>
          <div>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.45)', marginBottom: 14 }}>
              MEDIAN PATIENT · FIRST PROMPT → RX E-SIGNED
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 500, fontSize: 'clamp(72px, 8vw, 128px)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              <FlapStr s="00" big />
              <span style={{ color: accent, margin: '0 6px', fontFamily: FONT.mono }}>:</span>
              <FlapStr s="52" big />
              <span style={{ color: accent, margin: '0 6px', fontFamily: FONT.mono }}>:</span>
              <FlapStr s="17" big />
            </div>
            <div style={{ marginTop: 14, display: 'flex', gap: 24, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: 'rgba(255,255,255,0.5)' }}>
              <span>HR</span><span style={{ marginLeft: 32 }}>MIN</span><span style={{ marginLeft: 40 }}>SEC</span>
            </div>
          </div>
        </div>

        {/* Column headers */}
        <div style={{
          maxWidth: 1280, margin: '0 auto', marginTop: 36,
          display: 'grid', gridTemplateColumns: '64px 120px 1.4fr 120px 120px 140px', gap: 16,
          padding: '12px 20px',
          borderTop: `1px solid ${accent}40`, borderBottom: `1px solid ${accent}40`,
          background: `linear-gradient(180deg, ${accent}10, transparent)`,
          fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: accent,
        }}>
          <span>FLT</span><span>ROLE</span><span>ROUTE</span><span>SCHED.</span><span>ACTUAL</span>
          <span style={{ textAlign: 'right' }}>STATUS</span>
        </div>
      </div>

      {/* Flight rows */}
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 28px', position: 'relative' }}>
        {STEPS.map((s, i) => (
          <div key={s.n} style={{ borderBottom: `1px solid rgba(255,255,255,0.08)` }}>
            {/* Board row */}
            <div style={{
              display: 'grid', gridTemplateColumns: '64px 120px 1.4fr 120px 120px 140px',
              gap: 16, alignItems: 'center', padding: '24px 20px',
            }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 14, letterSpacing: '0.08em', color: accent }}>{s.n}</div>
              <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.55)' }}>{s.role}</div>
              <div>
                <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 500, letterSpacing: '-0.025em', lineHeight: 1.1, color: C.paper }}>{s.title}</div>
                <div style={{ marginTop: 4, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.45)' }}>
                  {s.code} · GATE {s.gate}
                </div>
              </div>
              <div style={{
                fontFamily: FONT.mono, fontSize: 22, letterSpacing: '-0.01em',
                color: 'rgba(255,255,255,0.55)',
                textDecoration: s.sched !== s.actual ? 'line-through' : 'none',
                textDecorationColor: 'rgba(255,255,255,0.35)',
              }}>
                {s.sched}
              </div>
              <div style={{ fontFamily: FONT.mono, fontSize: 22, letterSpacing: '-0.01em', color: s.sched !== s.actual ? accent : C.paper }}>
                {s.actual}
              </div>
              <div style={{ textAlign: 'right' }}>
                <span style={{
                  display: 'inline-block', padding: '6px 10px',
                  background: i === STEPS.length - 1 ? 'transparent' : accent,
                  color: i === STEPS.length - 1 ? accent : C.dark,
                  border: i === STEPS.length - 1 ? `1px solid ${accent}` : 'none',
                  fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', fontWeight: 500,
                }}>
                  {s.stamp}
                </span>
              </div>
            </div>

            {/* Description + artifact */}
            <div style={{ padding: '0 20px 36px', display: 'grid', gridTemplateColumns: '64px 120px 1.4fr 380px', gap: 16 }}>
              <div /><div />
              <p style={{ margin: 0, fontFamily: FONT.sans, fontSize: 16, lineHeight: 1.55, color: 'rgba(255,255,255,0.62)', maxWidth: 480 }}>
                {s.d}
              </p>
              <div>{s.artifact(accent)}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
