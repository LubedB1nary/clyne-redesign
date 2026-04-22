'use client';

import { PlaceholderImage } from '@/components/ui/primitives';
import { External } from '@/components/ui/icons';
import { C, FONT } from '@/lib/tokens';
import type { ToolAction } from '@/lib/chat-replies';

function Sparkline({ values, stroke }: { values: number[]; stroke: string }) {
  const W = 100, H = 26;
  const min = Math.min(...values), max = Math.max(...values);
  const range = max - min || 1;
  const d = values.map((v, i) => {
    const x = (i / (values.length - 1)) * W;
    const y = H - ((v - min) / range) * H;
    return `${i === 0 ? 'M' : 'L'}${x} ${y}`;
  }).join(' ');
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', marginTop: 6 }}>
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.5" />
    </svg>
  );
}

export function ToolCard({
  action,
  accent,
  active,
  onPreview,
}: {
  action: ToolAction;
  accent: string;
  active: boolean;
  onPreview: (url: string) => void;
}) {
  if (action.type === 'product') {
    return (
      <button onClick={() => onPreview(action.url)} style={{
        width: '100%', textAlign: 'left', cursor: 'pointer',
        padding: 14, background: C.paper, border: `1px solid ${active ? accent : C.ink08}`,
        boxShadow: active ? `0 0 0 3px ${accent}22` : 'none',
        display: 'flex', gap: 14, alignItems: 'center', borderRadius: 12,
      }}>
        <PlaceholderImage label="RX" ratio="1/1" style={{ width: 64, height: 64, flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>{action.tag}</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 16, fontWeight: 500, color: C.ink, marginTop: 2, letterSpacing: '-0.01em' }}>{action.name}</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 13, color: C.ink60, marginTop: 2 }}>{action.desc}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontFamily: FONT.sans, fontSize: 18, fontWeight: 500, color: C.ink }}>{action.price}</div>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink40 }}>PREVIEW →</div>
        </div>
      </button>
    );
  }

  if (action.type === 'nav') {
    return (
      <button onClick={() => onPreview(action.url)} style={{
        width: '100%', textAlign: 'left', cursor: 'pointer',
        padding: '12px 14px', background: C.bone, border: `1px solid ${active ? accent : C.ink08}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>OPEN PAGE</div>
          <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink, marginTop: 2 }}>{action.label}</div>
        </div>
        <External size={14} style={{ color: C.ink60 }} />
      </button>
    );
  }

  if (action.type === 'calc') {
    return (
      <div style={{ padding: 16, background: C.bone, border: `1px solid ${C.ink08}` }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>BMI & ELIGIBILITY</div>
        <div style={{ marginTop: 10, display: 'flex', gap: 28 }}>
          {[
            { l: 'BMI', v: '31.2' },
            { l: 'TARGET', v: '25.0' },
            { l: 'ELIGIBLE', v: 'YES', hi: true },
            { l: '12-WK PROJ.', v: '−8.1%' },
          ].map(k => (
            <div key={k.l}>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>{k.l}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 26, letterSpacing: '-0.02em', color: k.hi ? accent : C.ink, marginTop: 4, fontWeight: 500 }}>{k.v}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (action.type === 'labs') {
    return (
      <div style={{ padding: 16, background: C.paper, border: `1px solid ${C.ink08}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>LAB PANEL · LAST 4 QUARTERS</div>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink40 }}>SOURCE: LABCORP</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12, marginTop: 14 }}>
          {[
            { l: 'HBA1C', v: '6.3', u: '%', s: 'high', t: [5.8, 5.9, 6.0, 6.1, 6.3] },
            { l: 'LDL-C', v: '118', u: 'mg/dL', s: 'high', t: [112, 115, 115, 118, 118] },
            { l: 'BP', v: '128/82', u: '', s: 'normal', t: [120, 124, 126, 126, 128] },
            { l: 'CRP', v: '2.1', u: 'mg/L', s: 'normal', t: [2.0, 2.2, 1.9, 2.1, 2.1] },
          ].map(k => (
            <div key={k.l} style={{ border: `1px solid ${C.ink08}`, padding: 10 }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.12em', color: C.ink40 }}>{k.l}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 22, letterSpacing: '-0.02em', color: C.ink, marginTop: 2, fontWeight: 500 }}>
                {k.v}<span style={{ fontSize: 11, color: C.ink40, marginLeft: 3 }}>{k.u}</span>
              </div>
              <Sparkline values={k.t} stroke={k.s === 'high' ? accent : C.ink40} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (action.type === 'plan') {
    return (
      <div style={{ padding: 16, background: C.ink, color: C.paper, border: `1px solid ${C.ink}` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: 'rgba(255,255,255,0.5)' }}>AI-DRAFTED CARE PLAN</div>
          <div style={{ fontFamily: FONT.mono, fontSize: 10, color: accent }}>PROVIDER REVIEW · PENDING</div>
        </div>
        <div style={{ marginTop: 12, fontFamily: FONT.sans, fontSize: 22, fontWeight: 500, letterSpacing: '-0.02em' }}>
          12-week oral semaglutide · titration plan
        </div>
        <div style={{ marginTop: 14, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
          {[['WK 1-4', '3 mg / day'], ['WK 5-8', '7 mg / day'], ['WK 9-12', '14 mg / day'], ['WK 13+', 'Reassess']].map(([k, v]) => (
            <div key={k} style={{ border: `1px solid rgba(255,255,255,0.1)`, padding: '10px 12px' }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, color: 'rgba(255,255,255,0.5)', letterSpacing: '0.14em' }}>{k}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 14, marginTop: 3 }}>{v}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 14, fontFamily: FONT.sans, fontSize: 13, color: 'rgba(255,255,255,0.7)', lineHeight: 1.5 }}>
          Expected A1c reduction: <b style={{ color: accent }}>−0.8 to −1.1</b>.
          Expected weight loss: <b style={{ color: accent }}>6-9%</b> of body weight.
        </div>
        <div style={{ marginTop: 14, display: 'flex', gap: 8 }}>
          <button style={{ padding: '8px 14px', border: 'none', background: accent, color: C.dark, fontFamily: FONT.sans, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
            Send to physician →
          </button>
          <button style={{ padding: '8px 14px', border: `1px solid rgba(255,255,255,0.2)`, background: 'transparent', color: C.paper, fontFamily: FONT.sans, fontSize: 13, cursor: 'pointer' }}>
            Edit plan
          </button>
        </div>
      </div>
    );
  }

  return null;
}
