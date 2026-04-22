// Clyne design system — tokens, primitives, icons
// All components exported to window for sibling babel scripts.

const CLYNE = {
  teal: '#2FA4A0',
  tealDeep: '#1F7A77',
  tealSoft: '#D4EBE9',
  tealMist: '#EAF4F3',
  ink: '#0B1010',
  ink80: 'rgba(11,16,16,0.8)',
  ink60: 'rgba(11,16,16,0.6)',
  ink40: 'rgba(11,16,16,0.4)',
  ink20: 'rgba(11,16,16,0.2)',
  ink08: 'rgba(11,16,16,0.08)',
  ink04: 'rgba(11,16,16,0.04)',
  paper: '#FFFFFF',
  bone: '#F6F3EE',
  sand: '#EDE8DF',
  dark: '#0A0E0E',
  darkPanel: '#0F1515',
  darkLine: 'rgba(255,255,255,0.08)',
  darkLine2: 'rgba(255,255,255,0.14)',
  darkInk: '#E8EFEE',
  darkInk60: 'rgba(232,239,238,0.6)',
  darkInk40: 'rgba(232,239,238,0.4)',
};

// ---------- Logo ----------
function ClyneWordmark({ color = CLYNE.teal, height = 22, tm = true }) {
  // Recreation of the "clyne" wordmark in pure text for crisp scaling. Uses geometric grotesk.
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'flex-start', gap: 2,
      fontFamily: "'Geist', system-ui, sans-serif",
      fontWeight: 600, letterSpacing: '-0.055em',
      fontSize: height, lineHeight: 1, color,
    }}>
      <span>clyne</span>
      {tm && <sup style={{ fontSize: height * 0.32, fontWeight: 500, letterSpacing: 0, marginTop: height * 0.12 }}>™</sup>}
    </span>
  );
}

// ---------- Icons (stroke, 1.4, lucide-inspired) ----------
const Ic = {
  Search: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>,
  ArrowUp: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 19V5M5 12l7-7 7 7"/></svg>,
  ArrowRight: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M5 12h14M13 5l7 7-7 7"/></svg>,
  Arrow: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M7 17 17 7M9 7h8v8"/></svg>,
  Plus: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><path d="M12 5v14M5 12h14"/></svg>,
  Close: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><path d="M6 6l12 12M18 6 6 18"/></svg>,
  Sparkle: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></svg>,
  Spark: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3 13.8 9 20 10.5 13.8 12 12 18l-1.8-6L4 10.5 10.2 9Z"/></svg>,
  Shield: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/></svg>,
  Pill: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/></svg>,
  Chat: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 5h16v11H9l-5 4Z"/></svg>,
  Heart: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.7A4 4 0 0 1 19 10c0 5.5-7 10-7 10Z"/></svg>,
  Dot: (p) => <svg viewBox="0 0 8 8" {...p}><circle cx="4" cy="4" r="3" fill="currentColor"/></svg>,
  Bell: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5Z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>,
  Cart: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 4h2l2.5 12h11L21 8H7"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></svg>,
  User: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="9" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>,
  Grid: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" {...p}><rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/></svg>,
  Menu: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}><path d="M4 7h16M4 12h16M4 17h16"/></svg>,
  Check: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m5 12 5 5 9-11"/></svg>,
  External: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M14 4h6v6M10 14 20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></svg>,
  Mic: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>,
  Camera: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="4"/></svg>,
  Paperclip: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 11 11 20a5 5 0 1 1-7-7l9-9a3.5 3.5 0 0 1 5 5L9 18a2 2 0 0 1-3-3l8-8"/></svg>,
  TrendUp: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 17 10 10l4 4 7-8"/><path d="M14 6h7v7"/></svg>,
  Moon: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M20 14A8 8 0 1 1 10 4a6 6 0 0 0 10 10Z"/></svg>,
  Sun: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>,
  Activity: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M3 12h4l2-7 4 14 2-7h6"/></svg>,
  Droplet: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3s6 7 6 11a6 6 0 1 1-12 0c0-4 6-11 6-11Z"/></svg>,
  Flame: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="M12 3c1 3 4 4 4 8a4 4 0 1 1-8 0c0-2 2-3 2-5 1 1 2 1 2-3Z"/></svg>,
  Scale: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" {...p}><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M8 9h8M12 12v5"/></svg>,
  Chevron: (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}><path d="m9 6 6 6-6 6"/></svg>,
};

// ---------- Primitives ----------
function PlaceholderImage({ label, ratio = '4/5', dark = false, style = {} }) {
  const bg = dark ? CLYNE.darkPanel : '#ECE6DB';
  const stripe = dark ? 'rgba(255,255,255,0.05)' : 'rgba(11,16,16,0.05)';
  const txt = dark ? CLYNE.darkInk60 : CLYNE.ink60;
  return (
    <div style={{
      aspectRatio: ratio,
      background: `repeating-linear-gradient(135deg, ${bg} 0 14px, ${stripe} 14px 15px)`,
      border: `1px solid ${dark ? CLYNE.darkLine : CLYNE.ink08}`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: txt, fontFamily: "'Geist Mono', monospace", fontSize: 11,
      letterSpacing: '0.08em', textTransform: 'uppercase',
      ...style,
    }}>
      <span style={{ background: dark ? CLYNE.dark : CLYNE.bone, padding: '4px 10px', border: `1px solid ${dark ? CLYNE.darkLine : CLYNE.ink08}` }}>{label}</span>
    </div>
  );
}

function Pill({ children, tone = 'line', style = {} }) {
  const tones = {
    line: { background: 'transparent', color: CLYNE.ink80, border: `1px solid ${CLYNE.ink20}` },
    teal: { background: CLYNE.tealMist, color: CLYNE.tealDeep, border: `1px solid ${CLYNE.teal}30` },
    solid: { background: CLYNE.ink, color: CLYNE.paper, border: `1px solid ${CLYNE.ink}` },
    dark: { background: 'rgba(255,255,255,0.06)', color: CLYNE.darkInk, border: `1px solid ${CLYNE.darkLine2}` },
  };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '5px 10px', borderRadius: 999,
      fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.02em',
      ...tones[tone], ...style,
    }}>{children}</span>
  );
}

function MonoLabel({ children, style = {} }) {
  return <div style={{
    fontFamily: "'Geist Mono', monospace", fontSize: 11, letterSpacing: '0.14em',
    textTransform: 'uppercase', color: CLYNE.ink60, ...style,
  }}>{children}</div>;
}

function HairlineDiv({ dark = false }) {
  return <div style={{ height: 1, background: dark ? CLYNE.darkLine : CLYNE.ink08 }}/>;
}

Object.assign(window, {
  CLYNE, ClyneWordmark, Ic, PlaceholderImage, Pill, MonoLabel, HairlineDiv,
});
