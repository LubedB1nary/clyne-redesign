import React, { CSSProperties } from 'react';
import { C, FONT } from '@/lib/tokens';

// Clyne wordmark
export function ClyneWordmark({
  color = C.ink,
  height = 22,
  tm = true,
}: {
  color?: string;
  height?: number;
  tm?: boolean;
}) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'flex-start',
      gap: 2,
      fontFamily: FONT.sans,
      fontWeight: 600,
      letterSpacing: '-0.055em',
      fontSize: height,
      lineHeight: 1,
      color,
    }}>
      <span>clyne</span>
      {tm && (
        <sup style={{
          fontSize: height * 0.32,
          fontWeight: 500,
          letterSpacing: 0,
          marginTop: height * 0.12,
        }}>™</sup>
      )}
    </span>
  );
}

// Mono label
export function MonoLabel({
  children,
  style,
  className,
}: {
  children: React.ReactNode;
  style?: CSSProperties;
  className?: string;
}) {
  return (
    <div
      className={className}
      style={{
        fontFamily: FONT.mono,
        fontSize: 11,
        letterSpacing: '0.14em',
        textTransform: 'uppercase',
        color: C.ink60,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Pill badge
type PillTone = 'line' | 'teal' | 'solid' | 'dark';

const pillTones: Record<PillTone, CSSProperties> = {
  line: { background: 'transparent', color: C.ink80, border: `1px solid ${C.ink20}` },
  teal: { background: C.tealMist, color: C.tealDeep, border: `1px solid ${C.teal}30` },
  solid: { background: C.ink, color: C.paper, border: `1px solid ${C.ink}` },
  dark: { background: 'rgba(255,255,255,0.06)', color: C.darkInk, border: `1px solid ${C.darkLine2}` },
};

export function Pill({
  children,
  tone = 'line',
  style,
}: {
  children: React.ReactNode;
  tone?: PillTone;
  style?: CSSProperties;
}) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      padding: '5px 10px',
      borderRadius: 999,
      fontFamily: FONT.mono,
      fontSize: 11,
      letterSpacing: '0.02em',
      ...pillTones[tone],
      ...style,
    }}>
      {children}
    </span>
  );
}

// Placeholder image (striped box with label)
export function PlaceholderImage({
  label,
  ratio = '4/5',
  dark = false,
  style,
}: {
  label: string;
  ratio?: string;
  dark?: boolean;
  style?: CSSProperties;
}) {
  const bg = dark ? C.darkPanel : '#ECE6DB';
  const stripe = dark ? 'rgba(255,255,255,0.05)' : 'rgba(11,16,16,0.05)';
  const txt = dark ? C.darkInk60 : C.ink60;
  return (
    <div style={{
      aspectRatio: ratio,
      background: `repeating-linear-gradient(135deg, ${bg} 0 14px, ${stripe} 14px 15px)`,
      border: `1px solid ${dark ? C.darkLine : C.ink08}`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: txt,
      fontFamily: FONT.mono,
      fontSize: 11,
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      ...style,
    }}>
      <span style={{
        background: dark ? C.dark : C.bone,
        padding: '4px 10px',
        border: `1px solid ${dark ? C.darkLine : C.ink08}`,
      }}>
        {label}
      </span>
    </div>
  );
}

// Hairline divider
export function HairlineDiv({ dark = false }: { dark?: boolean }) {
  return (
    <div style={{
      height: 1,
      background: dark ? C.darkLine : C.ink08,
    }} />
  );
}
