'use client';

import { PlaceholderImage } from '@/components/ui/primitives';
import { Shield, External, Close } from '@/components/ui/icons';
import { C, FONT } from '@/lib/tokens';

const ghostBtn: React.CSSProperties = {
  display: 'inline-flex', alignItems: 'center', gap: 6,
  padding: '6px 12px', borderRadius: 999, border: `1px solid ${C.ink08}`,
  background: 'transparent', color: C.ink80,
  fontFamily: FONT.sans, fontSize: 12, cursor: 'pointer',
};

const iconSquare: React.CSSProperties = {
  width: 30, height: 30, borderRadius: 10, border: 'none', background: 'transparent', color: C.ink60,
  display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
};

function HairlineDivBlock() {
  return <div style={{ height: 1, background: C.ink08, margin: '32px 0' }} />;
}

function FoundayoPreview({ accent }: { accent: string }) {
  return (
    <div style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <PlaceholderImage label="foundayo 7 mg" ratio="3/4" />
        <div>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 999,
            background: C.tealMist, color: C.tealDeep, border: `1px solid ${C.teal}30`,
            fontFamily: FONT.mono, fontSize: 11,
          }}>
            <Shield size={12} /> FDA-approved
          </span>
          <h1 style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1, margin: '14px 0 0' }}>
            Foundayo™
          </h1>
          <div style={{ fontFamily: FONT.sans, fontSize: 15, color: C.ink60, marginTop: 8 }}>
            Oral semaglutide · Once-daily pill
          </div>
          <div style={{ marginTop: 22, paddingTop: 16, borderTop: `1px solid ${C.ink08}` }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink40, letterSpacing: '0.14em' }}>FROM</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 36, fontWeight: 500, letterSpacing: '-0.02em' }}>
              $149<span style={{ fontSize: 14, color: C.ink60, marginLeft: 4 }}>/ month</span>
            </div>
          </div>
          <button style={{
            marginTop: 18, width: '100%', padding: 14, background: C.ink, color: C.paper, border: 'none',
            fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, cursor: 'pointer',
          }}>
            Start free visit
          </button>
        </div>
      </div>
      <HairlineDivBlock />
      <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>TRIAL RESULTS · PIONEER 4</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 12 }}>
        {[['15.1%', 'avg. weight loss at wk 68'], ['−1.2', 'HbA1c reduction'], ['92%', 'patients hit target dose']].map(([v, l]) => (
          <div key={l} style={{ border: `1px solid ${C.ink08}`, padding: 14 }}>
            <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink }}>{v}</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 13, color: C.ink60, marginTop: 4 }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GLP1Preview() {
  return (
    <div style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
      <h1 style={{ fontFamily: FONT.sans, fontSize: 44, fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1 }}>
        GLP-1, made accessible.
      </h1>
      <p style={{ fontFamily: FONT.sans, fontSize: 17, color: C.ink60, marginTop: 14, lineHeight: 1.5 }}>
        Pills, injectables, and compounded options — all reviewed by a physician.
      </p>
      <div style={{ marginTop: 24, display: 'grid', gap: 12 }}>
        {[
          { n: 'Foundayo™', p: 'from $149/mo', t: 'ORAL · FDA' },
          { n: 'Wegovy Pill', p: 'from $199/mo', t: 'ORAL · FDA' },
          { n: 'Compounded semaglutide', p: 'from $89/mo', t: 'INJECTABLE' },
        ].map(x => (
          <div key={x.n} style={{ display: 'flex', gap: 14, padding: 12, border: `1px solid ${C.ink08}` }}>
            <PlaceholderImage label="med" ratio="1/1" style={{ width: 64, height: 64 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink40, letterSpacing: '0.14em' }}>{x.t}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 18, fontWeight: 500, letterSpacing: '-0.01em', color: C.ink, marginTop: 2 }}>{x.n}</div>
              <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink60, marginTop: 2 }}>{x.p}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LabsPreview({ accent }: { accent: string }) {
  return (
    <div style={{ padding: 32, maxWidth: 720, margin: '0 auto' }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink60 }}>
        LABS · MAYA S. · MRN 88421
      </div>
      <h1 style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', margin: '8px 0 0' }}>
        Hemoglobin A1c
      </h1>
      <div style={{ marginTop: 18, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {([['Q1 25', '5.8'], ['Q2 25', '5.9'], ['Q3 25', '6.1'], ['Q4 25', '6.3', true]] as const).map(([q, v, hi]) => (
          <div key={q} style={{ border: `1px solid ${hi ? accent : C.ink08}`, padding: 12, background: hi ? `${accent}10` : C.paper }}>
            <div style={{ fontFamily: FONT.mono, fontSize: 10, color: C.ink40, letterSpacing: '0.14em' }}>{q}</div>
            <div style={{ fontFamily: FONT.sans, fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: hi ? accent : C.ink, marginTop: 4 }}>
              {v}<span style={{ fontSize: 12, color: C.ink60, marginLeft: 2 }}>%</span>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 24, padding: 16, background: C.bone, border: `1px solid ${C.ink08}` }}>
        <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink40 }}>AI INTERPRETATION</div>
        <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink, marginTop: 8, lineHeight: 1.55 }}>
          A1c has climbed from 5.8 to 6.3 over 12 months — still prediabetic, but trending toward the
          type-2 threshold. With your GLP-1 plan starting next week, a retest at week 10 is recommended.
        </div>
      </div>
    </div>
  );
}

function IntakePreview() {
  return (
    <div style={{ padding: 32, maxWidth: 560, margin: '0 auto' }}>
      <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase', color: C.ink60 }}>
        INTAKE · WEIGHT LOSS · STEP 4 OF 14
      </div>
      <h1 style={{ fontFamily: FONT.sans, fontSize: 32, fontWeight: 500, letterSpacing: '-0.02em', margin: '8px 0 20px', lineHeight: 1.15 }}>
        What's your current weight?
      </h1>
      <div style={{ padding: 18, border: `1px solid ${C.ink20}`, display: 'flex', alignItems: 'baseline', gap: 10 }}>
        <input
          defaultValue="188"
          style={{
            border: 'none', outline: 'none', background: 'transparent',
            fontFamily: FONT.sans, fontSize: 40, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink, width: 120,
          }}
        />
        <span style={{ fontFamily: FONT.mono, fontSize: 12, color: C.ink60 }}>LBS</span>
      </div>
      <button style={{
        marginTop: 20, width: '100%', padding: 14, border: 'none',
        background: C.ink, color: C.paper,
        fontFamily: FONT.sans, fontSize: 15, fontWeight: 500, cursor: 'pointer',
      }}>
        Continue →
      </button>
    </div>
  );
}

function PreviewRouter({ url, accent }: { url: string; accent: string }) {
  if (url.startsWith('/products/foundayo')) return <FoundayoPreview accent={accent} />;
  if (url.startsWith('/glp-1')) return <GLP1Preview />;
  if (url.startsWith('/dashboard/labs')) return <LabsPreview accent={accent} />;
  if (url.startsWith('/intake')) return <IntakePreview />;
  return <div style={{ padding: 40, fontFamily: FONT.sans }}>Loading {url}…</div>;
}

export function PreviewPane({ url, accent, onClose }: { url: string; accent: string; onClose: () => void }) {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: C.bone, minWidth: 0 }}>
      <div style={{
        height: 44, borderBottom: `1px solid ${C.ink08}`, background: C.paper,
        display: 'flex', alignItems: 'center', padding: '0 14px', gap: 12,
      }}>
        <span style={{ fontFamily: FONT.mono, fontSize: 11, color: C.ink60, flex: 1 }}>
          clynehealth.com<span style={{ color: C.ink }}>{url}</span>
        </span>
        <button style={ghostBtn}>
          <External size={12} /> Open
        </button>
        <button onClick={onClose} style={iconSquare}>
          <Close size={14} />
        </button>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <PreviewRouter url={url} accent={accent} />
      </div>
    </div>
  );
}
