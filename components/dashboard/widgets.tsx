'use client';

import { Sparkle, ArrowRight } from '@/components/ui/icons';
import { C, FONT } from '@/lib/tokens';

type Ctx = {
  dk: boolean;
  bg: string;
  panel: string;
  ink: string;
  ink60: string;
  ink40: string;
  line: string;
  accent: string;
};

// ————— AI Coach card —————
export function AICoachCard({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  return (
    <div style={{
      gridColumn,
      background: C.ink, color: C.paper, padding: 28,
      display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20,
      minHeight: 280,
    }}>
      <div>
        <span style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 10px', background: `${ctx.accent}20`, color: ctx.accent,
          fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', borderRadius: 999,
        }}>
          <Sparkle size={12} /> CLYNE AI · 6:14 AM
        </span>
        <h3 style={{
          fontFamily: FONT.sans, fontSize: 32, fontWeight: 500, letterSpacing: '-0.025em',
          lineHeight: 1.12, marginTop: 18, textWrap: 'balance' as 'balance', maxWidth: 720,
        }}>
          You're tracking ahead of schedule — but your sleep has trended down 3 nights running.
        </h3>
        <p style={{
          fontFamily: FONT.sans, fontSize: 15, color: 'rgba(255,255,255,0.65)', marginTop: 14,
          lineHeight: 1.55, maxWidth: 720,
        }}>
          I've drafted a note to Dr. Chen asking whether to hold at 7mg for another week.
          Send, edit, or dismiss.
        </p>
      </div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button style={{
          padding: '10px 16px', border: 'none', background: ctx.accent, color: C.dark,
          fontFamily: FONT.sans, fontSize: 14, fontWeight: 500, cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', gap: 8,
        }}>
          Send to Dr. Chen <ArrowRight size={14} />
        </button>
        <button style={{
          padding: '10px 16px', border: '1px solid rgba(255,255,255,0.2)', background: 'transparent',
          color: C.paper, fontFamily: FONT.sans, fontSize: 14, cursor: 'pointer',
        }}>
          Edit draft
        </button>
        <button style={{
          padding: '10px 16px', border: 'none', background: 'transparent',
          color: 'rgba(255,255,255,0.5)', fontFamily: FONT.sans, fontSize: 14, cursor: 'pointer',
        }}>
          Dismiss
        </button>
      </div>
    </div>
  );
}

// ————— Readiness gauge —————
export function ReadinessCard({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  const value = 82;
  const R = 70, STROKE = 10;
  const circ = 2 * Math.PI * R;
  return (
    <div style={{
      gridColumn,
      background: ctx.panel, border: `1px solid ${ctx.line}`, padding: 24,
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>READINESS · TODAY</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
        <svg viewBox={`0 0 ${R * 2 + STROKE} ${R * 2 + STROKE}`} style={{ width: 170, height: 170 }}>
          <circle cx={R + STROKE / 2} cy={R + STROKE / 2} r={R} fill="none" stroke={ctx.line} strokeWidth={STROKE} />
          <circle
            cx={R + STROKE / 2} cy={R + STROKE / 2} r={R} fill="none"
            stroke={ctx.accent} strokeWidth={STROKE} strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - value / 100)}
            transform={`rotate(-90 ${R + STROKE / 2} ${R + STROKE / 2})`}
          />
          <text x={R + STROKE / 2} y={R + STROKE / 2 + 6} textAnchor="middle"
            style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', fill: ctx.ink }}>
            {value}
          </text>
        </svg>
        <div>
          <div style={{ fontFamily: FONT.sans, fontSize: 18, fontWeight: 500, color: ctx.ink, letterSpacing: '-0.02em' }}>Primed to push</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 13, color: ctx.ink60, marginTop: 4, lineHeight: 1.45 }}>
            HRV up, sleep efficient, resting HR steady. Good day for strength training.
          </div>
          <div style={{ marginTop: 10, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.1em', color: ctx.accent }}>
            ↑ +12 VS LAST WK
          </div>
        </div>
      </div>
    </div>
  );
}

// ————— Symptom Radar —————
export function SymptomRadarCard({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  const axes = ['NAUSEA', 'FATIGUE', 'HUNGER', 'MOOD', 'SLEEP', 'GI', 'ENERGY', 'FOCUS'];
  const thisWeek = [0.25, 0.4, 0.2, 0.7, 0.55, 0.3, 0.7, 0.75];
  const lastWeek = [0.55, 0.6, 0.5, 0.5, 0.45, 0.55, 0.5, 0.55];
  const cx = 180, cy = 180, R = 130;
  const toPt = (v: number, i: number): [number, number] => {
    const a = (i / axes.length) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * v * R, cy + Math.sin(a) * v * R];
  };
  const poly = (vals: number[]) => vals.map((v, i) => toPt(v, i).join(',')).join(' ');

  return (
    <div style={{
      gridColumn,
      background: ctx.panel, border: `1px solid ${ctx.line}`, padding: 24,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>AI · SYMPTOM RADAR</div>
      <div style={{ fontFamily: FONT.sans, fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em', marginTop: 4, color: ctx.ink }}>
        This week vs. last
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '12px 0' }}>
        <svg viewBox="0 0 360 360" style={{ width: '100%', maxWidth: 340 }}>
          {[0.25, 0.5, 0.75, 1].map(r => (
            <polygon key={r} points={axes.map((_, i) => toPt(r, i).join(',')).join(' ')}
              fill="none" stroke={ctx.line} strokeWidth="0.8" />
          ))}
          {axes.map((_, i) => {
            const [x, y] = toPt(1, i);
            return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke={ctx.line} />;
          })}
          <polygon points={poly(lastWeek)}
            fill={ctx.dk ? 'rgba(255,255,255,0.06)' : 'rgba(11,16,16,0.06)'}
            stroke={ctx.dk ? 'rgba(255,255,255,0.2)' : 'rgba(11,16,16,0.2)'}
            strokeDasharray="4 4" />
          <polygon points={poly(thisWeek)} fill={`${ctx.accent}40`} stroke={ctx.accent} strokeWidth="1.6" />
          {thisWeek.map((v, i) => {
            const [x, y] = toPt(v, i);
            return <circle key={i} cx={x} cy={y} r="3" fill={ctx.accent} />;
          })}
          {axes.map((a, i) => {
            const [x, y] = toPt(1.14, i);
            return (
              <text key={a} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
                style={{ fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.1em', fill: ctx.ink60 }}>
                {a}
              </text>
            );
          })}
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 16, fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.1em', color: ctx.ink60 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 10, background: `${ctx.accent}40`, border: `1px solid ${ctx.accent}` }} />THIS WEEK
        </span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 10, background: ctx.dk ? 'rgba(255,255,255,0.06)' : 'rgba(11,16,16,0.06)', border: '1px dashed rgba(255,255,255,0.3)' }} />LAST WEEK
        </span>
      </div>
    </div>
  );
}

// ————— Trajectory chart —————
export function TrajectoryCard({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  const W = 440, H = 220, PAD = 20;
  const actual = [220, 218, 215, 212, 210, 207, 205, 202];
  const projection = [202, 200, 197, 195, 192, 190, 187, 185];
  const all = [...actual, ...projection];
  const min = Math.min(...all) - 3, max = Math.max(...all) + 3;
  const scale = (arr: number[], offset = 0): [number, number][] => arr.map((v, i) => {
    const x = PAD + ((i + offset) / (actual.length + projection.length - 1)) * (W - PAD * 2);
    const y = PAD + (1 - (v - min) / (max - min)) * (H - PAD * 2);
    return [x, y];
  });
  const a = scale(actual);
  const p = scale(projection, actual.length - 1);
  const pathD = (pts: [number, number][]) => pts.map((pt, i) => `${i === 0 ? 'M' : 'L'}${pt[0]} ${pt[1]}`).join(' ');

  return (
    <div style={{
      gridColumn,
      background: ctx.panel, border: `1px solid ${ctx.line}`, padding: 24,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>12-WEEK TRAJECTORY</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 6 }}>
        <div style={{ fontFamily: FONT.sans, fontSize: 52, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, color: ctx.ink }}>
          202<span style={{ fontSize: 18, color: ctx.ink60, marginLeft: 4 }}>lbs</span>
        </div>
        <div style={{ fontFamily: FONT.mono, fontSize: 11, color: ctx.accent, letterSpacing: '0.1em' }}>↓ 18 LBS · WK 8</div>
      </div>
      <div style={{ flex: 1, marginTop: 20, display: 'flex', alignItems: 'center' }}>
        <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%' }}>
          <defs>
            <linearGradient id="trajFill" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor={ctx.accent} stopOpacity="0.25" />
              <stop offset="100%" stopColor={ctx.accent} stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${pathD(a)} L${a[a.length - 1][0]} ${H - PAD} L${a[0][0]} ${H - PAD}Z`} fill="url(#trajFill)" />
          <path d={pathD(a)} stroke={ctx.accent} strokeWidth="2" fill="none" />
          <path d={pathD(p)} stroke={ctx.accent} strokeWidth="2" fill="none" strokeDasharray="5 5" opacity="0.5" />
          <circle cx={a[a.length - 1][0]} cy={a[a.length - 1][1]} r="5" fill={ctx.accent} />
          <text x={a[a.length - 1][0] + 12} y={a[a.length - 1][1] + 4}
            style={{ fontFamily: FONT.mono, fontSize: 10, fill: ctx.ink, letterSpacing: '0.1em' }}>
            NOW
          </text>
          <text x={p[p.length - 1][0] - 8} y={p[p.length - 1][1] + 4} textAnchor="end"
            style={{ fontFamily: FONT.mono, fontSize: 10, fill: ctx.ink60, letterSpacing: '0.1em' }}>
            185 · PROJ.
          </text>
        </svg>
      </div>
      <div style={{
        fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.12em', color: ctx.ink60,
        display: 'flex', justifyContent: 'space-between',
      }}>
        <span>WK 0</span><span>WK 8 · NOW</span><span>WK 16</span>
      </div>
    </div>
  );
}

// ————— Vitals strip —————
export function VitalsStrip({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  const vitals = [
    { l: 'HR', v: '64', u: 'bpm', d: 'RESTING' },
    { l: 'HRV', v: '52', u: 'ms', d: '↑ +4' },
    { l: 'SpO2', v: '98', u: '%', d: 'NORMAL' },
    { l: 'BP', v: '118/78', u: '', d: 'IN RANGE' },
    { l: 'STEPS', v: '8.2K', u: '', d: '↑ VS AVG' },
  ];
  return (
    <div style={{
      gridColumn,
      background: ctx.panel, border: `1px solid ${ctx.line}`, padding: 24,
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>VITALS · LIVE</div>
      <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: `repeat(${vitals.length}, 1fr)`, gap: 18 }}>
        {vitals.map(v => (
          <div key={v.l} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink60 }}>{v.l}</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 500, letterSpacing: '-0.03em', color: ctx.ink }}>{v.v}</div>
              {v.u && <div style={{ fontFamily: FONT.sans, fontSize: 12, color: ctx.ink60 }}>{v.u}</div>}
            </div>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.1em', color: ctx.accent }}>{v.d}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ————— Treatment tracker —————
export function TreatmentTracker({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  const steps = ['INTAKE', 'REVIEW', 'PHARMACY', 'SHIPPED', 'DELIVERED'];
  const current = 3;
  return (
    <div style={{
      gridColumn,
      background: ctx.panel, border: `1px solid ${ctx.line}`, padding: 24,
      display: 'flex', flexDirection: 'column', gap: 18,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>ORDER · 30-DAY REFILL</div>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.accent }}>ETA WED · 2 DAYS</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
        {steps.map((s, i) => {
          const done = i <= current;
          return (
            <div key={s} style={{ flex: 1, position: 'relative', display: 'flex', alignItems: 'center', flexDirection: 'column' }}>
              <div style={{
                width: 28, height: 28, borderRadius: 999,
                background: done ? ctx.accent : ctx.panel,
                border: `1.5px solid ${done ? ctx.accent : ctx.line}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: done ? C.dark : ctx.ink60, fontFamily: FONT.mono, fontSize: 10, fontWeight: 500,
                zIndex: 2, flexShrink: 0,
              }}>
                {done ? '✓' : i + 1}
              </div>
              {i < steps.length - 1 && (
                <div style={{
                  position: 'absolute', top: 14, left: '50%', right: '-50%',
                  height: 1.5, background: done && i < current ? ctx.accent : ctx.line, zIndex: 1,
                }} />
              )}
              <div style={{
                marginTop: 12, fontFamily: FONT.mono, fontSize: 9, letterSpacing: '0.14em',
                color: done ? ctx.ink : ctx.ink60,
              }}>
                {s}
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 4, padding: 14, background: ctx.dk ? 'rgba(255,255,255,0.04)' : C.bone, border: `1px solid ${ctx.line}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, color: ctx.ink }}>Foundayo™ · 7 mg</div>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink60, marginTop: 2 }}>
              NEXT RX: APR 29 · FEDEX TRK 7723
            </div>
          </div>
          <button style={{
            padding: '8px 14px', border: `1px solid ${ctx.line}`, background: 'transparent', color: ctx.ink,
            fontFamily: FONT.sans, fontSize: 12, cursor: 'pointer',
          }}>
            Track
          </button>
        </div>
      </div>
    </div>
  );
}

// ————— Medication / Dose check-in —————
export function MedicationCard({ ctx, gridColumn }: { ctx: Ctx; gridColumn?: string }) {
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const taken = [true, true, true, true, true, false, false];
  const streak = 24;
  return (
    <div style={{
      gridColumn,
      background: ctx.panel, border: `1px solid ${ctx.line}`, padding: 24,
      display: 'flex', flexDirection: 'column', gap: 16,
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.ink40 }}>TODAY · DOSE</div>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ctx.accent }}>STREAK · {streak} DAYS</div>
      </div>
      <div>
        <div style={{ fontFamily: FONT.sans, fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em', color: ctx.ink }}>
          Foundayo 7mg
        </div>
        <div style={{ fontFamily: FONT.sans, fontSize: 13, color: ctx.ink60, marginTop: 4 }}>
          Take with breakfast · 30 min before food
        </div>
      </div>
      <div style={{ display: 'flex', gap: 6 }}>
        {days.map((d, i) => (
          <div key={i} style={{
            flex: 1, aspectRatio: '1/1', borderRadius: 6,
            background: taken[i] ? ctx.accent : 'transparent',
            border: `1px solid ${taken[i] ? ctx.accent : ctx.line}`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: FONT.mono, fontSize: 11, fontWeight: 500,
            color: taken[i] ? C.dark : ctx.ink60,
          }}>
            {d}
          </div>
        ))}
      </div>
      <button style={{
        padding: '14px 20px', border: 'none', background: C.ink, color: C.paper,
        fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      }}>
        Mark today taken ✓
      </button>
    </div>
  );
}
