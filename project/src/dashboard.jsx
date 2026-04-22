// Patient dashboard — AI Insights + Symptom Radar + treatment-aware chat FAB
const { CLYNE: C, ClyneWordmark: CW, Ic: I, PlaceholderImage: PH, Pill: P, MonoLabel: M } = window;

function DashboardPage({ onNav, accent, theme }) {
  const dk = theme === 'dark';
  const bg = dk ? C.dark : C.bone;
  const panel = dk ? C.darkPanel : C.paper;
  const ink = dk ? C.darkInk : C.ink;
  const ink60 = dk ? C.darkInk60 : C.ink60;
  const ink40 = dk ? C.darkInk40 : C.ink40;
  const line = dk ? C.darkLine : C.ink08;

  const [tab, setTab] = React.useState('today');
  const [chatOpen, setChatOpen] = React.useState(false);

  const ctx = { dk, bg, panel, ink, ink60, ink40, line, accent };

  return (
    <div style={{ minHeight: '100vh', background: bg, color: ink, position: 'relative' }}>
      {dk && (
        <div style={{
          position: 'fixed', inset: 0, pointerEvents: 'none',
          background: `radial-gradient(ellipse 900px 500px at 15% 0%, ${accent}18, transparent 55%), radial-gradient(ellipse 800px 400px at 95% 30%, #7A5CFF14, transparent 55%)`,
        }}/>
      )}

      <DashTopBar ctx={ctx} onNav={onNav}/>

      <div style={{ maxWidth: 1380, margin: '0 auto', padding: '28px 28px 120px', position: 'relative' }}>
        <DashHeader ctx={ctx}/>
        <TabBar tab={tab} setTab={setTab} ctx={ctx}/>
        {tab === 'today' && <TodayTab ctx={ctx}/>}
        {tab === 'insights' && <InsightsTab ctx={ctx}/>}
        {tab === 'treatment' && <TreatmentTab ctx={ctx}/>}
        {tab === 'labs' && <LabsTab ctx={ctx}/>}
      </div>

      <ChatFAB accent={accent} open={chatOpen} setOpen={setChatOpen} dk={dk}/>
    </div>
  );
}

function DashTopBar({ ctx, onNav }) {
  const { dk, ink, ink60, line, panel, accent } = ctx;
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 30,
      borderBottom: `1px solid ${line}`,
      background: dk ? 'rgba(10,14,14,0.72)' : 'rgba(246,243,238,0.8)',
      backdropFilter: 'blur(18px)',
    }}>
      <div style={{ maxWidth: 1380, margin: '0 auto', padding: '14px 28px', display: 'flex', alignItems: 'center', gap: 18 }}>
        <div onClick={() => onNav('home')} style={{ cursor: 'pointer' }}>
          <CW color={ink} height={22}/>
        </div>
        <div style={{ width: 1, height: 20, background: line }}/>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>
          PATIENT · MRN 88421
        </div>
        <div style={{ flex: 1 }}/>
        {/* connected devices */}
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { l: 'WATCH', v: '●', c: accent },
            { l: 'RING', v: '●', c: accent },
            { l: 'SCALE', v: '—', c: ctx.ink40 },
          ].map(d => (
            <span key={d.l} style={{
              padding: '5px 10px', border: `1px solid ${line}`,
              fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: ink60,
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              <span style={{ color: d.c, fontSize: 9 }}>{d.v}</span>
              {d.l}
            </span>
          ))}
        </div>
        <button style={{ width: 34, height: 34, borderRadius: 999, border: `1px solid ${line}`, background: 'transparent', color: ink, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <I.Bell width="15" height="15"/>
          <span style={{ position: 'absolute', top: 7, right: 8, width: 6, height: 6, borderRadius: 999, background: '#E56B4B' }}/>
        </button>
        <div style={{ width: 34, height: 34, borderRadius: 999, background: `linear-gradient(135deg, ${accent}, ${C.tealDeep})`, color: C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Geist', sans-serif", fontSize: 12, fontWeight: 500 }}>MS</div>
      </div>
    </div>
  );
}

function DashHeader({ ctx }) {
  const { ink, ink60, ink40, accent } = ctx;
  const hour = new Date().getHours();
  const greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  return (
    <div style={{ display: 'flex', alignItems: 'end', justifyContent: 'space-between', marginTop: 16, flexWrap: 'wrap', gap: 20 }}>
      <div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: ink40 }}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }).toUpperCase()}
        </div>
        <h1 style={{
          fontFamily: "'Geist', sans-serif", fontSize: 54, fontWeight: 500, letterSpacing: '-0.035em',
          lineHeight: 1, margin: '10px 0 0', color: ink,
        }}>
          {greet}, <span style={{ fontStyle: 'italic', color: accent }}>Maya.</span>
        </h1>
        <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, color: ink60, marginTop: 10, maxWidth: 640, lineHeight: 1.5 }}>
          You're on day 24 of Foundayo. Your readiness is up 12% from last week.
          Clyne AI flagged one thing for review.
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <span style={{ padding: '8px 14px', border: `1px solid ${accent}40`, background: ctx.dk ? `${accent}14` : C.tealMist, color: ctx.dk ? accent : C.tealDeep, fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500, borderRadius: 999, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <I.Sparkle width="13" height="13"/> 1 AI-generated insight
        </span>
      </div>
    </div>
  );
}

function TabBar({ tab, setTab, ctx }) {
  const tabs = [
    { id: 'today', l: 'Today' },
    { id: 'insights', l: 'AI Insights' },
    { id: 'treatment', l: 'Treatment' },
    { id: 'labs', l: 'Labs' },
  ];
  return (
    <div style={{ marginTop: 32, display: 'flex', gap: 4, borderBottom: `1px solid ${ctx.line}`, overflowX: 'auto' }}>
      {tabs.map(t => (
        <button key={t.id} onClick={() => setTab(t.id)} style={{
          padding: '12px 18px', border: 'none', background: 'transparent',
          color: tab === t.id ? ctx.ink : ctx.ink60,
          borderBottom: `2px solid ${tab === t.id ? ctx.accent : 'transparent'}`,
          fontFamily: "'Geist', sans-serif", fontSize: 14, fontWeight: 500, letterSpacing: '-0.01em',
          cursor: 'pointer', marginBottom: -1,
        }}>{t.l}</button>
      ))}
    </div>
  );
}

// -------------- TODAY --------------
function TodayTab({ ctx }) {
  return (
    <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      <AICoachCard ctx={ctx} gridColumn="span 12"/>
      <ReadinessCard ctx={ctx} gridColumn="span 5"/>
      <VitalsStrip ctx={ctx} gridColumn="span 7"/>
      <TreatmentTracker ctx={ctx} gridColumn="span 7"/>
      <MedicationCard ctx={ctx} gridColumn="span 5"/>
      <ActivityCard ctx={ctx} gridColumn="span 6"/>
      <SleepCard ctx={ctx} gridColumn="span 6"/>
    </div>
  );
}

function Panel({ ctx, children, span, style = {}, gridColumn }) {
  return (
    <div style={{
      gridColumn: gridColumn || `span ${span || 4}`,
      background: ctx.panel, border: `1px solid ${ctx.line}`,
      padding: 20, position: 'relative', overflow: 'hidden',
      ...style,
    }}>{children}</div>
  );
}

// AI Coach — flagship card
function AICoachCard({ ctx, gridColumn }) {
  const { ink, ink60, ink40, accent, dk, line } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn} style={{
      background: dk ? `linear-gradient(135deg, #0F1515 0%, #12201D 100%)` : C.ink,
      color: C.paper,
      borderColor: dk ? C.darkLine2 : C.ink,
      padding: 0,
    }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr' }}>
        <div style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{
              padding: '5px 10px', borderRadius: 999, background: `${accent}20`, color: accent,
              fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}><I.Sparkle width="12" height="12"/>CLYNE AI · REVIEWED TODAY 6:14 AM</span>
          </div>
          <h2 style={{
            fontFamily: "'Geist', sans-serif", fontSize: 36, fontWeight: 500, letterSpacing: '-0.025em',
            lineHeight: 1.1, margin: '16px 0 0', color: C.paper, textWrap: 'balance',
          }}>
            You're tracking ahead of schedule — but your sleep has trended down 3 nights running.
          </h2>
          <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: 'rgba(255,255,255,0.7)', marginTop: 14, lineHeight: 1.55, maxWidth: 520 }}>
            That can amplify GI side effects as we escalate your Foundayo dose next week.
            I've drafted a message to your care team asking whether to hold at 7mg for another week.
            You can send, edit, or dismiss.
          </p>
          <div style={{ marginTop: 20, display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button style={{ padding: '10px 16px', border: 'none', background: accent, color: C.dark, fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500, cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              Send to Dr. Chen <I.ArrowRight width="13" height="13"/>
            </button>
            <button style={{ padding: '10px 16px', border: `1px solid rgba(255,255,255,0.2)`, background: 'transparent', color: C.paper, fontFamily: "'Geist', sans-serif", fontSize: 13, cursor: 'pointer' }}>Edit draft</button>
            <button style={{ padding: '10px 16px', border: `1px solid rgba(255,255,255,0.1)`, background: 'transparent', color: 'rgba(255,255,255,0.6)', fontFamily: "'Geist', sans-serif", fontSize: 13, cursor: 'pointer' }}>Dismiss</button>
          </div>
        </div>
        <div style={{
          background: 'rgba(0,0,0,0.3)', padding: 24, borderLeft: `1px solid rgba(255,255,255,0.06)`,
          display: 'flex', flexDirection: 'column', gap: 14,
        }}>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.4)' }}>AI-DRAFTED MESSAGE</div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, lineHeight: 1.55, color: 'rgba(255,255,255,0.85)', flex: 1 }}>
            Hi Dr. Chen — I noticed Maya's average sleep has dropped from 7h14 to 6h02
            over the past 3 nights, and her resting heart rate is up 4 bpm. Given
            we were planning to escalate to 14 mg next Monday, would you like to
            hold at 7 mg for an additional week?
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', paddingTop: 14, borderTop: `1px solid rgba(255,255,255,0.08)` }}>
            {['Sleep −1h12m', 'RHR +4bpm', 'Day 24 / 12w'].map(c => (
              <span key={c} style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, padding: '4px 8px', background: 'rgba(255,255,255,0.06)', color: C.paper, letterSpacing: '0.08em' }}>{c}</span>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

// Readiness gauge
function ReadinessCard({ ctx, gridColumn }) {
  const { ink, ink60, accent, dk } = ctx;
  const score = 78;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <M style={{ color: ctx.ink40 }}>READINESS</M>
        <M style={{ color: accent }}>+12 VS LAST WK</M>
      </div>
      <div style={{ marginTop: 16, display: 'flex', alignItems: 'center', gap: 20 }}>
        <Gauge score={score} accent={accent} dk={dk}/>
        <div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 64, fontWeight: 500, letterSpacing: '-0.035em', lineHeight: 1, color: ink }}>{score}</div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: ink60, marginTop: 4 }}>Good · rested</div>
        </div>
      </div>
      <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, paddingTop: 16, borderTop: `1px solid ${ctx.line}` }}>
        {[['HRV', '48'], ['RHR', '62'], ['TEMP', '−0.2'], ['SPO₂', '97']].map(([k, v]) => (
          <div key={k}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ctx.ink40, letterSpacing: '0.14em' }}>{k}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 20, fontWeight: 500, letterSpacing: '-0.02em', color: ink, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function Gauge({ score, accent, dk }) {
  const R = 58, cx = 70, cy = 70;
  const circ = 2 * Math.PI * R;
  const off = circ * (1 - score / 100);
  return (
    <svg width="140" height="140" viewBox="0 0 140 140">
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={dk ? 'rgba(255,255,255,0.08)' : C.ink08} strokeWidth="8"/>
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={accent} strokeWidth="8"
        strokeDasharray={circ} strokeDashoffset={off} strokeLinecap="round"
        transform={`rotate(-90 ${cx} ${cy})`}/>
    </svg>
  );
}

function VitalsStrip({ ctx, gridColumn }) {
  const { ink, ink60, accent } = ctx;
  const vitals = [
    { l: 'RESTING HR', v: '62', u: 'bpm', t: [60, 61, 63, 64, 62, 66, 62] },
    { l: 'HRV', v: '48', u: 'ms', t: [42, 44, 45, 46, 47, 46, 48] },
    { l: 'BP', v: '118/76', u: '', t: [120, 118, 120, 122, 118, 119, 118] },
    { l: 'WEIGHT', v: '182.4', u: 'lb', t: [188, 186.8, 186, 185, 184.2, 183.2, 182.4] },
  ];
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <M style={{ color: ctx.ink40 }}>VITALS · 7-DAY</M>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {vitals.map(v => (
          <div key={v.l}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ctx.ink40, letterSpacing: '0.12em' }}>{v.l}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 26, fontWeight: 500, letterSpacing: '-0.02em', color: ink, marginTop: 2 }}>
              {v.v}<span style={{ fontSize: 11, color: ink60, marginLeft: 3 }}>{v.u}</span>
            </div>
            <MiniSparkline values={v.t} accent={accent} dk={ctx.dk}/>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function MiniSparkline({ values, accent, dk }) {
  const W = 120, H = 34;
  const min = Math.min(...values), max = Math.max(...values);
  const range = max - min || 1;
  const pts = values.map((v, i) => {
    const x = (i / (values.length - 1)) * W;
    const y = H - ((v - min) / range) * (H - 4) - 2;
    return [x, y];
  });
  const d = pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x} ${y}`).join(' ');
  const fill = `${d} L${W} ${H} L0 ${H} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 6 }}>
      <path d={fill} fill={`${accent}15`}/>
      <path d={d} fill="none" stroke={accent} strokeWidth="1.4"/>
    </svg>
  );
}

function TreatmentTracker({ ctx, gridColumn }) {
  const { ink, ink60, accent, line } = ctx;
  const steps = ['Intake', 'Doctor review', 'Pharmacy', 'Shipping', 'Delivered'];
  const active = 4; // shipping
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <M style={{ color: ctx.ink40 }}>ORDER · FOUNDAYO 7 MG · NOV 14</M>
        <M style={{ color: accent }}>ETA · NOV 16</M>
      </div>
      <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: `repeat(${steps.length}, 1fr)`, gap: 0, position: 'relative' }}>
        {steps.map((s, i) => (
          <div key={s} style={{ position: 'relative', paddingTop: 22 }}>
            <div style={{ position: 'absolute', top: 6, left: 0, right: 0, height: 2, background: i < active ? accent : ctx.line }}/>
            <div style={{
              position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
              width: 14, height: 14, borderRadius: 999,
              background: i < active ? accent : (i === active ? C.paper : ctx.panel),
              border: `2px solid ${i <= active ? accent : ctx.line}`,
            }}/>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.1em', color: i <= active ? ink : ctx.ink40, textAlign: 'center' }}>
              {s.toUpperCase()}
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 22, paddingTop: 16, borderTop: `1px solid ${line}`, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 14 }}>
        {[
          ['TRACKING', 'USPS 9400 ···· 4821'],
          ['FROM', 'Foothills Pharmacy, NC'],
          ['REFILL', 'Auto · Dec 12'],
        ].map(([k, v]) => (
          <div key={k}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ctx.ink40, letterSpacing: '0.14em' }}>{k}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: ink, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function MedicationCard({ ctx, gridColumn }) {
  const { ink, ink60, accent } = ctx;
  const today = [
    { name: 'Foundayo 7 mg', t: '8:00 AM', done: true },
    { name: 'Metformin 500 mg', t: '12:00 PM', done: true },
    { name: 'Methylcobalamin', t: '6:00 PM', done: false },
  ];
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <M style={{ color: ctx.ink40 }}>TODAY'S MEDS</M>
        <M style={{ color: accent }}>STREAK · 23 DAYS</M>
      </div>
      <div style={{ marginTop: 14, display: 'grid', gap: 8 }}>
        {today.map((m, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: i < today.length - 1 ? `1px solid ${ctx.line}` : 'none' }}>
            <div style={{
              width: 22, height: 22, borderRadius: 999,
              background: m.done ? accent : 'transparent',
              border: `1.5px solid ${m.done ? accent : ctx.ink40}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {m.done && <I.Check width="13" height="13" style={{ color: C.dark }}/>}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: ink, letterSpacing: '-0.01em' }}>{m.name}</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: ctx.ink40 }}>{m.t}</div>
            </div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ActivityCard({ ctx, gridColumn }) {
  const { ink, accent } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <M style={{ color: ctx.ink40 }}>ACTIVITY · TODAY</M>
        <M style={{ color: accent }}>TARGET MET</M>
      </div>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {[['STEPS', '8,421', '/ 10,000'], ['ZONE 2', '22m', '/ 30m'], ['CAL', '2,141', 'BURNED']].map(([k, v, u]) => (
          <div key={k}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ctx.ink40, letterSpacing: '0.14em' }}>{k}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 30, fontWeight: 500, letterSpacing: '-0.02em', color: ink, marginTop: 4 }}>{v}</div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ctx.ink40, letterSpacing: '0.12em', marginTop: 2 }}>{u}</div>
          </div>
        ))}
      </div>
      <ActivityBars accent={accent} dk={ctx.dk}/>
    </Panel>
  );
}

function ActivityBars({ accent, dk }) {
  const data = [30, 45, 70, 55, 85, 60, 92, 40, 75, 68, 80, 95, 70, 50];
  return (
    <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', marginTop: 18, height: 48 }}>
      {data.map((v, i) => (
        <div key={i} style={{
          flex: 1, height: `${v}%`,
          background: i === data.length - 1 ? accent : (dk ? 'rgba(255,255,255,0.12)' : C.ink20),
        }}/>
      ))}
    </div>
  );
}

function SleepCard({ ctx, gridColumn }) {
  const { ink, ink60, accent, ink40 } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <M style={{ color: ink40 }}>SLEEP · LAST NIGHT</M>
        <M style={{ color: '#E56B4B' }}>−1H12M VS AVG</M>
      </div>
      <div style={{ marginTop: 14, display: 'flex', alignItems: 'baseline', gap: 12 }}>
        <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 52, fontWeight: 500, letterSpacing: '-0.03em', color: ink, lineHeight: 1 }}>6:02</div>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em', color: ink40 }}>TOTAL</div>
      </div>
      {/* sleep stages bar */}
      <div style={{ marginTop: 16, display: 'flex', height: 14, border: `1px solid ${ctx.line}` }}>
        {[
          { l: 'Awake', w: 8, c: ink40 },
          { l: 'REM', w: 18, c: accent },
          { l: 'Light', w: 52, c: `${accent}70` },
          { l: 'Deep', w: 22, c: C.tealDeep },
        ].map(s => (
          <div key={s.l} style={{ width: `${s.w}%`, background: s.c }}/>
        ))}
      </div>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {[['REM', '1:05'], ['LIGHT', '3:08'], ['DEEP', '1:18'], ['AWAKE', '0:31']].map(([k, v]) => (
          <div key={k}>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ink40, letterSpacing: '0.14em' }}>{k}</div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, fontWeight: 500, color: ink, marginTop: 2 }}>{v}</div>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// -------------- AI INSIGHTS TAB --------------
function InsightsTab({ ctx }) {
  return (
    <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      <SymptomRadar ctx={ctx} gridColumn="span 5"/>
      <WeeklyNarrative ctx={ctx} gridColumn="span 7"/>
      <TrajectoryChart ctx={ctx} gridColumn="span 8"/>
      <ResponseScoreCard ctx={ctx} gridColumn="span 4"/>
      <AIAgenda ctx={ctx} gridColumn="span 12"/>
    </div>
  );
}

function SymptomRadar({ ctx, gridColumn }) {
  const { ink, ink60, accent, dk, ink40 } = ctx;
  const axes = ['Nausea', 'Energy', 'Appetite', 'Sleep', 'Mood', 'GI', 'Focus', 'Hydration'];
  const thisWeek = [3, 6, 4, 5, 7, 4, 6, 6];
  const lastWeek = [5, 4, 6, 7, 5, 6, 5, 5];
  const cx = 160, cy = 160, R = 110;
  function pt(i, v) {
    const angle = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
    const r = (v / 10) * R;
    return [cx + Math.cos(angle) * r, cy + Math.sin(angle) * r];
  }
  const poly = (arr) => arr.map((v, i) => pt(i, v).join(',')).join(' ');
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <M style={{ color: ink40 }}>SYMPTOM RADAR</M>
        <M style={{ color: accent }}>AI · DERIVED FROM DAILY CHECK-INS</M>
      </div>
      <svg width="100%" viewBox="0 0 320 320" style={{ marginTop: 14 }}>
        {[0.25, 0.5, 0.75, 1].map(f => (
          <polygon key={f} points={axes.map((_, i) => pt(i, 10 * f).join(',')).join(' ')}
            fill="none" stroke={dk ? 'rgba(255,255,255,0.08)' : C.ink08} strokeWidth="1"/>
        ))}
        {axes.map((a, i) => {
          const [x, y] = pt(i, 10);
          return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={dk ? 'rgba(255,255,255,0.06)' : C.ink04}/>;
        })}
        <polygon points={poly(lastWeek)} fill={`${ink40}20`} stroke={ink40} strokeWidth="1" strokeDasharray="3 4"/>
        <polygon points={poly(thisWeek)} fill={`${accent}30`} stroke={accent} strokeWidth="1.8"/>
        {thisWeek.map((v, i) => { const [x, y] = pt(i, v); return <circle key={i} cx={x} cy={y} r={3.5} fill={accent}/>; })}
        {axes.map((a, i) => {
          const [x, y] = pt(i, 11.5);
          return <text key={a} x={x} y={y} textAnchor="middle" alignmentBaseline="middle"
            style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.1em', fill: ink60 }}>
            {a.toUpperCase()}
          </text>;
        })}
      </svg>
      <div style={{ display: 'flex', gap: 14, marginTop: 10, justifyContent: 'center' }}>
        <LegendDot c={accent} l="This week"/>
        <LegendDot c={ink40} l="Last week" dashed/>
      </div>
    </Panel>
  );
}

function LegendDot({ c, l, dashed }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: c }}>
      <span style={{ width: 14, height: 2, background: dashed ? `repeating-linear-gradient(90deg, ${c}, ${c} 3px, transparent 3px, transparent 6px)` : c }}/>
      {l.toUpperCase()}
    </span>
  );
}

function WeeklyNarrative({ ctx, gridColumn }) {
  const { ink, ink60, accent, ink40 } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <M style={{ color: ink40 }}>WEEKLY SUMMARY · AI-GENERATED</M>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, letterSpacing: '0.14em' }}>WEEK 4 OF 12</span>
      </div>
      <h3 style={{
        fontFamily: "'Geist', sans-serif", fontSize: 26, fontWeight: 500, letterSpacing: '-0.02em',
        lineHeight: 1.2, margin: '16px 0 0', color: ink, textWrap: 'balance',
      }}>
        Strong week. Appetite is resolving, energy is trending up, and we're on pace for your 12-week goal.
      </h3>
      <p style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: ink60, marginTop: 12, lineHeight: 1.55 }}>
        Weight is down 5.6 lb since you started. Your appetite score dropped from 6/10 to 4/10,
        which matches the expected Foundayo response curve. GI side effects have eased — only
        one day of reported nausea this week (vs. four last week). Sleep is the weak spot:
        you averaged 6h38, roughly 40 minutes under your baseline.
      </p>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, paddingTop: 16, borderTop: `1px solid ${ctx.line}` }}>
        {[['−5.6 LB', 'WT'], ['−0.3', 'A1C (PROJ)'], ['+12%', 'READINESS'], ['−2', 'SYMPTOM LOAD']].map(([v, l]) => (
          <div key={l}>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', color: accent }}>{v}</div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ink40, letterSpacing: '0.14em', marginTop: 3 }}>{l}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {['Read full summary', 'Share with provider', 'Export PDF'].map(s => (
          <button key={s} style={{ padding: '6px 12px', border: `1px solid ${ctx.line}`, background: 'transparent', color: ink60, fontFamily: "'Geist', sans-serif", fontSize: 12, cursor: 'pointer' }}>{s}</button>
        ))}
      </div>
    </Panel>
  );
}

function TrajectoryChart({ ctx, gridColumn }) {
  const { ink, ink40, accent, dk, line } = ctx;
  const W = 800, H = 240, P = 40;
  const actual = [0, -1.2, -2.1, -3.2, -4.1, -4.9, -5.6];
  const projected = [0, -1.2, -2.1, -3.2, -4.1, -4.9, -5.6, -6.4, -7.3, -8.3, -9.5, -10.9, -12.4];
  const goal = -14;
  const weeks = 12;
  const xAt = (i) => P + (i / weeks) * (W - 2 * P);
  const yAt = (v) => P + ((0 - v) / (0 - goal - 2)) * (H - 2 * P);
  const pathActual = actual.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i)} ${yAt(v)}`).join(' ');
  const pathProj = projected.map((v, i) => `${i === 0 ? 'M' : 'L'}${xAt(i)} ${yAt(v)}`).join(' ');
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <M style={{ color: ink40 }}>WEIGHT TRAJECTORY · 12-WEEK</M>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 6, color: ink }}>
            Projected: <span style={{ color: accent }}>−12.4 lb</span> by wk 12
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14 }}>
          <LegendDot c={accent} l="Actual"/>
          <LegendDot c={ink40} l="AI projection" dashed/>
        </div>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 14 }}>
        {/* gridlines */}
        {[0, -4, -8, -12].map(v => (
          <g key={v}>
            <line x1={P} x2={W - P} y1={yAt(v)} y2={yAt(v)} stroke={dk ? 'rgba(255,255,255,0.06)' : C.ink04}/>
            <text x={P - 8} y={yAt(v) + 3} textAnchor="end" style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, fill: ink40, letterSpacing: '0.08em' }}>{v} LB</text>
          </g>
        ))}
        {/* goal line */}
        <line x1={P} x2={W - P} y1={yAt(goal)} y2={yAt(goal)} stroke={accent} strokeDasharray="4 5" strokeWidth="1"/>
        <text x={W - P - 4} y={yAt(goal) - 6} textAnchor="end" style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, fill: accent, letterSpacing: '0.12em' }}>GOAL −14 LB</text>
        {/* projection */}
        <path d={pathProj} fill="none" stroke={ink40} strokeWidth="1.4" strokeDasharray="3 4"/>
        {/* actual area */}
        <path d={`${pathActual} L${xAt(actual.length - 1)} ${H - P} L${xAt(0)} ${H - P} Z`} fill={`${accent}15`}/>
        <path d={pathActual} fill="none" stroke={accent} strokeWidth="2"/>
        {/* current marker */}
        <circle cx={xAt(actual.length - 1)} cy={yAt(actual[actual.length - 1])} r="6" fill={accent}/>
        <circle cx={xAt(actual.length - 1)} cy={yAt(actual[actual.length - 1])} r="11" fill="none" stroke={accent} strokeOpacity="0.3"/>
        {/* x axis */}
        {[0, 2, 4, 6, 8, 10, 12].map(w => (
          <text key={w} x={xAt(w)} y={H - 14} textAnchor="middle" style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, fill: ink40, letterSpacing: '0.1em' }}>WK {w}</text>
        ))}
      </svg>
    </Panel>
  );
}

function ResponseScoreCard({ ctx, gridColumn }) {
  const { ink, accent, ink40, ink60 } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn} style={{
      background: ctx.dk ? `linear-gradient(135deg, ${accent}14, transparent)` : `linear-gradient(135deg, ${C.tealMist}, ${ctx.panel})`,
    }}>
      <M style={{ color: ink40 }}>TREATMENT RESPONSE</M>
      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 78, fontWeight: 500, letterSpacing: '-0.04em', color: accent, lineHeight: 1, marginTop: 10 }}>
        A<span style={{ fontSize: 36, color: ink40, fontStyle: 'italic' }}>−</span>
      </div>
      <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 14, color: ink60, marginTop: 6, lineHeight: 1.5 }}>
        You're in the top 22% of responders at week 4. Clyne AI predicts this holds through week 12.
      </div>
      <div style={{ marginTop: 16, paddingTop: 14, borderTop: `1px solid ${ctx.line}`, fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ink40, letterSpacing: '0.14em' }}>
        MODEL · CLYNE-RX-03 · N=42,118
      </div>
    </Panel>
  );
}

function AIAgenda({ ctx, gridColumn }) {
  const { ink, ink60, accent, ink40 } = ctx;
  const items = [
    { t: 'Hold Foundayo at 7 mg for 1 week', w: 'Awaiting Dr. Chen', tag: 'DOSE', ai: true },
    { t: 'Order A1c retest kit', w: 'Ship Mon · $0 with plan', tag: 'LABS' },
    { t: 'Swap morning yogurt for Greek yogurt (+12g protein)', w: 'Clyne AI · meal plan tweak', tag: 'NUTRITION', ai: true },
    { t: 'Sleep restoration protocol: bedtime −30 min, caffeine cutoff 1pm', w: '3-night trial', tag: 'SLEEP', ai: true },
  ];
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <M style={{ color: ink40 }}>AI AGENDA · 4 ITEMS</M>
        <span style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: accent, letterSpacing: '0.14em' }}>AUTO-SORTED BY IMPACT</span>
      </div>
      <div style={{ marginTop: 12 }}>
        {items.map((it, i) => (
          <div key={i} style={{
            display: 'grid', gridTemplateColumns: '24px 110px 1fr auto auto',
            alignItems: 'center', gap: 18,
            padding: '14px 0',
            borderBottom: i < items.length - 1 ? `1px solid ${ctx.line}` : 'none',
          }}>
            <div style={{ width: 18, height: 18, borderRadius: 4, border: `1.5px solid ${ink40}` }}/>
            <span style={{
              fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em',
              padding: '3px 7px', background: ctx.dk ? 'rgba(255,255,255,0.05)' : C.bone,
              color: it.ai ? accent : ink60, border: `1px solid ${it.ai ? `${accent}40` : ctx.line}`,
              textAlign: 'center',
            }}>{it.tag}</span>
            <div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 15, color: ink, letterSpacing: '-0.01em' }}>{it.t}</div>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.12em', color: ink40, marginTop: 3 }}>{it.w.toUpperCase()}</div>
            </div>
            {it.ai && <I.Sparkle width="14" height="14" style={{ color: accent }}/>}
            <I.Chevron width="14" height="14" style={{ color: ink40 }}/>
          </div>
        ))}
      </div>
    </Panel>
  );
}

// -------------- TREATMENT TAB --------------
function TreatmentTab({ ctx }) {
  return (
    <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 16 }}>
      <TreatmentTracker ctx={ctx} gridColumn="span 12"/>
      <MedicationCard ctx={ctx} gridColumn="span 5"/>
      <CareTeamCard ctx={ctx} gridColumn="span 7"/>
      <DoseCalendar ctx={ctx} gridColumn="span 12"/>
    </div>
  );
}

function CareTeamCard({ ctx, gridColumn }) {
  const { ink, ink60, accent, ink40 } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <M style={{ color: ink40 }}>CARE TEAM</M>
      <div style={{ marginTop: 14, display: 'flex', gap: 14, alignItems: 'center' }}>
        <div style={{ width: 56, height: 56, background: C.sand, border: `1px solid ${ctx.line}`, flexShrink: 0 }}/>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, fontWeight: 500, letterSpacing: '-0.01em', color: ink }}>Dr. Amara Chen, MD</div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: ink40, marginTop: 3 }}>ENDOCRINOLOGY · LICENSED IN NC · 11 YRS</div>
        </div>
        <button style={{ padding: '8px 14px', border: `1px solid ${accent}40`, background: `${accent}14`, color: ctx.dk ? accent : C.tealDeep, fontFamily: "'Geist', sans-serif", fontSize: 13, cursor: 'pointer' }}>
          Message
        </button>
      </div>
      <div style={{ marginTop: 14, padding: 12, background: ctx.dk ? 'rgba(255,255,255,0.03)' : C.bone, border: `1px solid ${ctx.line}` }}>
        <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em', color: ink40 }}>LAST MESSAGE · YESTERDAY</div>
        <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, color: ink, marginTop: 6, lineHeight: 1.55 }}>
          "Nice progress, Maya. Keep the 7mg for now — I saw the Clyne AI note about sleep. Let's reconnect Friday."
        </div>
      </div>
    </Panel>
  );
}

function DoseCalendar({ ctx, gridColumn }) {
  const { ink, ink60, accent, ink40 } = ctx;
  return (
    <Panel ctx={ctx} gridColumn={gridColumn}>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <M style={{ color: ink40 }}>DOSE CALENDAR · 12 WEEKS</M>
        <M style={{ color: accent }}>YOU ARE HERE · WK 4 DAY 3</M>
      </div>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 4 }}>
        {Array.from({ length: 12 }).map((_, w) => {
          const dose = w < 4 ? 3 : w < 8 ? 7 : 14;
          const active = w <= 3;
          return (
            <div key={w} style={{
              padding: 10, border: `1px solid ${w === 3 ? accent : ctx.line}`,
              background: w === 3 ? `${accent}14` : 'transparent',
              textAlign: 'center',
            }}>
              <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ink40, letterSpacing: '0.14em' }}>WK {w + 1}</div>
              <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 18, fontWeight: 500, color: active ? ink : ink40, marginTop: 6 }}>{dose}<span style={{ fontSize: 10, color: ink40, marginLeft: 2 }}>mg</span></div>
              <div style={{ marginTop: 6, height: 2, background: active ? accent : ctx.line }}/>
            </div>
          );
        })}
      </div>
    </Panel>
  );
}

// -------------- LABS TAB --------------
function LabsTab({ ctx }) {
  const { ink, ink60, accent, ink40 } = ctx;
  const labs = [
    { l: 'HBA1C', v: '6.3', u: '%', range: '<5.7', status: 'high', t: [5.8, 5.9, 6.0, 6.1, 6.3] },
    { l: 'FASTING GLUCOSE', v: '112', u: 'mg/dL', range: '<100', status: 'high', t: [102, 106, 108, 110, 112] },
    { l: 'TOTAL CHOL', v: '212', u: 'mg/dL', range: '<200', status: 'high', t: [198, 204, 208, 210, 212] },
    { l: 'LDL-C', v: '118', u: 'mg/dL', range: '<100', status: 'high', t: [110, 112, 115, 116, 118] },
    { l: 'HDL-C', v: '52', u: 'mg/dL', range: '>40', status: 'ok', t: [48, 49, 50, 51, 52] },
    { l: 'TSH', v: '1.8', u: 'mIU/L', range: '0.4–4.0', status: 'ok', t: [1.9, 1.8, 2.0, 1.9, 1.8] },
    { l: 'VITAMIN D', v: '28', u: 'ng/mL', range: '30–100', status: 'low', t: [26, 27, 27, 28, 28] },
    { l: 'CRP', v: '2.1', u: 'mg/L', range: '<3.0', status: 'ok', t: [2.3, 2.0, 2.1, 2.1, 2.1] },
  ];
  return (
    <div style={{ marginTop: 28 }}>
      <div style={{
        padding: 20, border: `1px solid ${accent}40`, background: ctx.dk ? `${accent}10` : C.tealMist,
        color: ctx.dk ? ink : C.tealDeep,
        display: 'grid', gridTemplateColumns: 'auto 1fr auto', gap: 20, alignItems: 'center',
      }}>
        <I.Sparkle width="20" height="20"/>
        <div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, letterSpacing: '0.14em' }}>AI LAB TRANSLATOR</div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 16, fontWeight: 500, letterSpacing: '-0.01em', marginTop: 4 }}>
            3 markers are trending the right direction on Foundayo. Your Vitamin D is slightly low — a D3 supplement would help.
          </div>
        </div>
        <button style={{ padding: '8px 14px', border: `1px solid ${accent}`, background: accent, color: C.dark, fontFamily: "'Geist', sans-serif", fontSize: 13, cursor: 'pointer' }}>Explain my labs</button>
      </div>
      <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        {labs.map(lab => (
          <Panel ctx={ctx} key={lab.l} span={1}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
              <M style={{ color: ink40 }}>{lab.l}</M>
              <span style={{
                fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.12em',
                color: lab.status === 'high' ? '#E56B4B' : lab.status === 'low' ? '#D4A84B' : accent,
              }}>{lab.status === 'high' ? '▲ HIGH' : lab.status === 'low' ? '▼ LOW' : '● NORMAL'}</span>
            </div>
            <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 30, fontWeight: 500, letterSpacing: '-0.02em', color: ink, marginTop: 8 }}>
              {lab.v}<span style={{ fontSize: 12, color: ink60, marginLeft: 4 }}>{lab.u}</span>
            </div>
            <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 10, color: ink40, letterSpacing: '0.12em', marginTop: 2 }}>RANGE {lab.range}</div>
            <MiniSparkline values={lab.t} accent={lab.status === 'ok' ? accent : '#E56B4B'} dk={ctx.dk}/>
          </Panel>
        ))}
      </div>
    </div>
  );
}

// -------------- FLOATING CHAT --------------
function ChatFAB({ accent, open, setOpen, dk }) {
  return (
    <React.Fragment>
      {open && <FabPanel accent={accent} dk={dk} onClose={() => setOpen(false)}/>}
      <button onClick={() => setOpen(!open)} style={{
        position: 'fixed', right: 28, bottom: 28, zIndex: 20,
        width: 58, height: 58, borderRadius: 999,
        background: accent, color: C.dark, border: 'none',
        boxShadow: `0 20px 40px -10px ${accent}80`,
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {open ? <I.Close width="22" height="22"/> : <I.Sparkle width="24" height="24"/>}
      </button>
    </React.Fragment>
  );
}

function FabPanel({ accent, dk, onClose }) {
  const bg = dk ? 'rgba(15,21,21,0.92)' : 'rgba(255,255,255,0.95)';
  const ink = dk ? C.darkInk : C.ink;
  const ink60 = dk ? C.darkInk60 : C.ink60;
  const line = dk ? C.darkLine2 : C.ink08;
  return (
    <div style={{
      position: 'fixed', right: 28, bottom: 100, zIndex: 20,
      width: 380, height: 520, background: bg,
      backdropFilter: 'blur(30px) saturate(180%)',
      WebkitBackdropFilter: 'blur(30px) saturate(180%)',
      border: `1px solid ${line}`, borderRadius: 18,
      boxShadow: '0 40px 80px -20px rgba(0,0,0,0.3)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden',
    }}>
      <div style={{ padding: '14px 16px', borderBottom: `1px solid ${line}`, display: 'flex', alignItems: 'center', gap: 10 }}>
        <I.Sparkle width="14" height="14" style={{ color: accent }}/>
        <div>
          <div style={{ fontFamily: "'Geist', sans-serif", fontSize: 13, fontWeight: 500, color: ink }}>Clyne AI</div>
          <div style={{ fontFamily: "'Geist Mono', monospace", fontSize: 9, letterSpacing: '0.14em', color: ink60 }}>TREATMENT-AWARE · MAYA</div>
        </div>
        <span style={{ flex: 1 }}/>
        <button onClick={onClose} style={{ width: 28, height: 28, border: `1px solid ${line}`, background: 'transparent', color: ink60, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <I.Close width="12" height="12"/>
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <FBubble role="ai" accent={accent} dk={dk}>Morning, Maya. You're on day 24. I noticed your sleep trend — want to talk about it?</FBubble>
        <FBubble role="user" accent={accent}>What's my dose next week?</FBubble>
        <FBubble role="ai" accent={accent} dk={dk}>
          Originally 14 mg, but given 3 nights of poor sleep + 4 bpm RHR rise, I'm recommending you hold at 7 mg.
          I've drafted a message to Dr. Chen — it's waiting in your AI Agenda.
        </FBubble>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['Open the draft', 'What if I escalate anyway?', 'Why does sleep matter?'].map(s => (
            <button key={s} style={{ padding: '5px 10px', borderRadius: 999, border: `1px solid ${line}`, background: 'transparent', color: ink, fontFamily: "'Geist', sans-serif", fontSize: 11, cursor: 'pointer' }}>{s}</button>
          ))}
        </div>
      </div>
      <div style={{ padding: 12, borderTop: `1px solid ${line}` }}>
        <div style={{ border: `1px solid ${line}`, padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8, borderRadius: 12 }}>
          <I.Sparkle width="13" height="13" style={{ color: accent }}/>
          <span style={{ flex: 1, fontFamily: "'Geist', sans-serif", fontSize: 13, color: ink60 }}>Ask about your treatment…</span>
          <button style={{ width: 26, height: 26, borderRadius: 999, border: 'none', background: ink, color: dk ? C.dark : C.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}><I.ArrowUp width="13" height="13"/></button>
        </div>
      </div>
    </div>
  );
}

function FBubble({ role, children, accent, dk }) {
  const mine = role === 'user';
  const ink = dk ? C.darkInk : C.ink;
  return (
    <div style={{ display: 'flex', justifyContent: mine ? 'flex-end' : 'flex-start' }}>
      <div style={{
        maxWidth: '88%',
        background: mine ? accent : (dk ? 'rgba(255,255,255,0.05)' : C.bone),
        color: mine ? C.dark : ink,
        padding: '8px 12px', borderRadius: 12,
        fontFamily: "'Geist', sans-serif", fontSize: 13, lineHeight: 1.5,
      }}>{children}</div>
    </div>
  );
}

Object.assign(window, { DashboardPage });
