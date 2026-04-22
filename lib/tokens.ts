export const C = {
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
} as const;

export const DEFAULT_ACCENT = C.teal;

export const FONT = {
  sans: "var(--font-geist-sans), system-ui, sans-serif",
  mono: "var(--font-geist-mono), monospace",
} as const;

export type AccentColor = string;
