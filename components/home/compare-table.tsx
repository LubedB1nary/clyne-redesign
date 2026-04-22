import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const SCORE = [
  { k: 'AI concierge', clyne: 'Always-on', ro: '—', hims: '—', lilly: '—' },
  { k: 'Oral GLP-1', clyne: '$149/mo', ro: '—', hims: '—', lilly: 'Shots only' },
  { k: 'Physician access', clyne: '24/7', ro: 'M–F', hims: 'M–F', lilly: 'Email' },
  { k: 'Lab panel', clyne: 'Included', ro: '+$89', hims: '—', lilly: 'Incl.' },
  { k: 'Switch onboarding', clyne: '2 min import', ro: 'Re-intake', hims: 'Re-intake', lilly: 'Re-intake' },
];

const KPIS = [
  { v: '3,418', l: 'SWITCHED TO CLYNE · Q2', sub: 'Ro, Hims, LillyDirect' },
  { v: '$2,140', l: 'SAVED / YEAR · MEDIAN', sub: 'after switch' },
  { v: '94%', l: 'RETENTION @ 6 MONTHS', sub: 'vs. 61% category' },
];

const QUOTES = [
  {
    id: 'EXIT-2287', from: 'Ro', heat: 'MOST QUOTED', rotate: -1.2,
    meta: 'M · 41 · Charlotte NC · 7 mo on Ro',
    fix: 'Clyne imports your Rx in 2 min. Labs pull automatically.',
    fragments: [['$99/month', false], [' just to be told to upload my labs ', true], ['again', false], ['. Nobody called. I had to email my refill request ', true], ['four times', false], ['.', true]],
    text: <>I paid <mark>$99/month</mark> just to be told to upload my labs <mark>again</mark>. Nobody called. I had to email my refill request <mark>four times</mark>.</>,
  },
  {
    id: 'EXIT-2311', from: 'Hims', heat: 'NEW', rotate: 0.8,
    meta: 'F · 34 · Austin TX · 4 mo on Hims',
    fix: 'Clyne AI escalates anything clinical to a physician within minutes.',
    text: <>It felt like a <mark>vending machine</mark>. I asked one question about a side effect and got a canned article. <mark>No human ever answered.</mark></>,
  },
  {
    id: 'EXIT-2198', from: 'LillyDirect', heat: 'CLINICAL', rotate: -0.6,
    meta: 'F · 52 · Queens NY · 3 mo on LillyDirect',
    fix: "Clyne Coach monitors titration weekly; physician reviews every step.",
    text: <>Great drug, <mark>no care</mark>. There's nobody helping you titrate. I stopped at 5mg because I didn't know if my nausea was <mark>normal</mark>.</>,
  },
  {
    id: 'EXIT-2342', from: 'Ro', heat: '$', rotate: 1.5,
    meta: 'M · 38 · Seattle WA · 5 mo on Ro',
    fix: 'Clyne is $0 membership. Unshipped orders are fully refunded.',
    text: <>Their <mark>$49 cancel fee</mark> was the final straw. I had already been paying for months without ever speaking to a doctor.</>,
  },
];

function Hi({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ background: `${DEFAULT_ACCENT}44`, color: C.ink, padding: '0 3px', boxShadow: `inset 0 -2px 0 ${DEFAULT_ACCENT}` }}>
      {children}
    </span>
  );
}

export function CompareTable({ accent = DEFAULT_ACCENT }: { accent?: string }) {
  return (
    <section style={{ padding: '120px 28px 96px', background: C.bone, position: 'relative', overflow: 'hidden' }}>
      {/* Graph paper */}
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.6, pointerEvents: 'none',
        backgroundImage: `linear-gradient(${C.ink08} 1px, transparent 1px), linear-gradient(90deg, ${C.ink08} 1px, transparent 1px)`,
        backgroundSize: '28px 28px',
        maskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black, transparent)',
        WebkitMaskImage: 'radial-gradient(ellipse 90% 80% at 50% 50%, black, transparent)',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', position: 'relative' }}>
        {/* Case file header */}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 14, padding: '10px 14px',
          background: C.ink, color: C.paper, maxWidth: 560,
          fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em',
        }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: accent }} />
          <span>CASE FILE · 2026-Q2-EXITS</span>
          <span style={{ flex: 1 }} />
          <span style={{ color: accent }}>N = 3,418</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 64, alignItems: 'end', marginTop: 22 }}>
          <div>
            <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: accent }}>03 — THE SWITCH</div>
            <h2 style={{
              margin: '14px 0 0', fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.045em',
              fontSize: 'clamp(64px, 7vw, 112px)', lineHeight: 0.9, textWrap: 'balance' as 'balance', color: C.ink,
            }}>
              We read the <span style={{ fontStyle: 'italic', color: accent }}>exit surveys</span><br />
              so you don't have to.
            </h2>
          </div>
          <div>
            <p style={{ fontFamily: FONT.sans, fontSize: 18, lineHeight: 1.55, color: C.ink60, maxWidth: 460 }}>
              Every patient who switched to Clyne last quarter told us, in their own words,
              why they left. Four excerpts below — transcribed, redacted, mounted on the wall.
            </p>
            <div style={{ marginTop: 16, display: 'flex', gap: 10, alignItems: 'center' }}>
              <span style={{
                display: 'inline-block', padding: '4px 8px',
                border: `1.5px solid ${accent}`, color: accent,
                fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em',
                transform: 'rotate(-4deg)',
              }}>VERIFIED · AUDITED Q2 '26</span>
              <span style={{
                display: 'inline-block', padding: '4px 8px',
                border: `1.5px solid ${C.ink}`, color: C.ink,
                fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em',
                transform: 'rotate(2deg)',
              }}>4 OF 3,418</span>
            </div>
          </div>
        </div>

        {/* Evidence wall */}
        <div style={{ marginTop: 60, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 36 }}>
          {QUOTES.map(q => (
            <div key={q.id} style={{ transform: `rotate(${q.rotate}deg)`, transformOrigin: 'center top' }}>
              <div style={{
                background: C.paper, border: `1px solid ${C.ink}`,
                boxShadow: `8px 10px 0 ${C.ink}`, padding: '22px 26px 20px', position: 'relative',
              }}>
                {/* Pushpin */}
                <div style={{
                  position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)',
                  width: 18, height: 18, borderRadius: 999,
                  background: `radial-gradient(circle at 35% 30%, ${accent} 0%, ${accent} 30%, ${C.tealDeep} 70%)`,
                  boxShadow: `0 2px 3px rgba(0,0,0,0.3), inset 1px 1px 2px rgba(255,255,255,0.4)`,
                }} />

                {/* Top row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: C.ink60 }}>{q.id}</div>
                  <div style={{ flex: 1 }} />
                  <span style={{
                    display: 'inline-block', padding: '4px 8px', transform: 'rotate(-6deg)',
                    border: `1.5px solid ${accent}`, color: accent,
                    fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em',
                  }}>{q.heat}</span>
                </div>

                {/* Competitor name with strikethrough */}
                <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 10 }}>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: C.ink60 }}>LEFT</div>
                  <div style={{ position: 'relative', display: 'inline-block' }}>
                    <span style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink }}>{q.from}</span>
                    <span style={{ position: 'absolute', left: -4, right: -4, top: '52%', height: 2, background: accent, transform: 'rotate(-3deg)' }} />
                  </div>
                </div>

                {/* Quote */}
                <blockquote style={{ margin: '18px 0 0', fontFamily: FONT.sans, fontSize: 22, fontWeight: 400, letterSpacing: '-0.02em', lineHeight: 1.35, color: C.ink }}>
                  "{q.text}"
                </blockquote>

                {/* Meta */}
                <div style={{ marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {q.meta.split(' · ').map((m, j) => (
                    <span key={j} style={{
                      padding: '3px 8px',
                      background: j === 2 ? C.ink : C.sand,
                      color: j === 2 ? C.paper : C.ink,
                      fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em',
                    }}>
                      {j === 2 ? '█████████' : m}
                    </span>
                  ))}
                </div>

                {/* Clyne fix */}
                <div style={{ marginTop: 18, paddingTop: 14, borderTop: `1px dashed ${C.ink20}`, display: 'grid', gridTemplateColumns: '44px 1fr', gap: 12 }}>
                  <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.16em', color: accent, lineHeight: 1.2 }}>CLYNE<br />FIX</div>
                  <div style={{ fontFamily: FONT.sans, fontSize: 14, lineHeight: 1.5, color: C.ink, letterSpacing: '-0.01em' }}>{q.fix}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Scoreboard */}
        <div style={{ marginTop: 88 }}>
          <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginBottom: 18, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink60 }}>THE SCOREBOARD</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 500, letterSpacing: '-0.025em', color: C.ink, marginTop: 6 }}>
                The same five things, priced four different ways.
              </div>
            </div>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: C.ink60 }}>PUBLIC PRICING · Q2 2026</div>
          </div>

          <div style={{ border: `1px solid ${C.ink}`, background: C.paper, boxShadow: `8px 10px 0 ${C.ink}` }}>
            <div style={{
              display: 'grid', gridTemplateColumns: '1.2fr 1.6fr 1fr 1fr 1fr',
              padding: '14px 20px', background: C.ink, color: C.paper,
              fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em',
            }}>
              <span>CRITERION</span>
              <span style={{ color: accent }}>CLYNE</span>
              <span>RO</span><span>HIMS</span><span>LILLYDIRECT</span>
            </div>
            {SCORE.map((s, i) => (
              <div key={s.k} style={{
                display: 'grid', gridTemplateColumns: '1.2fr 1.6fr 1fr 1fr 1fr',
                padding: '16px 20px', alignItems: 'center',
                borderTop: i === 0 ? 'none' : `1px solid ${C.ink08}`,
              }}>
                <span style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>{s.k}</span>
                <span style={{ background: `${accent}12`, margin: '-16px 0', padding: '16px 14px', borderLeft: `3px solid ${accent}`, display: 'flex', alignItems: 'center' }}>
                  <span style={{ fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, color: C.ink, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ width: 12, height: 12, borderRadius: 999, background: accent, color: C.dark, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 9 }}>✓</span>
                    {s.clyne}
                  </span>
                </span>
                {[s.ro, s.hims, s.lilly].map((v, j) => (
                  <span key={j} style={{ fontFamily: FONT.sans, fontSize: 15, color: v === '—' ? C.ink40 : C.ink80 }}>{v}</span>
                ))}
              </div>
            ))}
          </div>

          {/* KPI strip */}
          <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: `1px solid ${C.ink20}` }}>
            {KPIS.map((k, i) => (
              <div key={k.l} style={{
                padding: '22px 24px', borderRight: i < 2 ? `1px solid ${C.ink20}` : 'none',
                background: i === 0 ? C.ink : 'transparent', color: i === 0 ? C.paper : C.ink,
                display: 'flex', flexDirection: 'column', gap: 6,
              }}>
                <div style={{ fontFamily: FONT.sans, fontSize: 48, fontWeight: 500, letterSpacing: '-0.04em', color: i === 0 ? accent : C.ink, lineHeight: 0.95 }}>{k.v}</div>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.16em', textTransform: 'uppercase' }}>{k.l}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 13, color: i === 0 ? 'rgba(255,255,255,0.55)' : C.ink60 }}>{k.sub}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div style={{ marginTop: 28, padding: '24px 28px', background: C.dark, color: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.18em', color: accent }}>READY TO SWITCH?</div>
              <div style={{ marginTop: 6, fontFamily: FONT.sans, fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em' }}>
                Import your prescription in under two minutes.
              </div>
            </div>
            <button style={{
              padding: '14px 22px', background: accent, color: C.dark, border: 'none',
              fontFamily: FONT.sans, fontSize: 14, fontWeight: 500, cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', gap: 10,
            }}>
              Import my current Rx <span>→</span>
            </button>
          </div>
        </div>

        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>
          <span>SOURCES · PUBLIC PRICING + 3,418 EXIT SURVEYS · AUDITED Q2 '26</span>
          <span>TRADEMARKS BELONG TO THEIR RESPECTIVE OWNERS</span>
        </div>
      </div>
    </section>
  );
}
