'use client';

import Link from 'next/link';
import { ClyneWordmark } from '@/components/ui/primitives';
import { Sparkle, Search, Cart } from '@/components/ui/icons';
import { C, FONT } from '@/lib/tokens';

const NAV_LINKS = [
  { href: '/treatments', label: 'Treatments' },
  { href: '/platform', label: 'Platform' },
  { href: '/science', label: 'Science' },
  { href: '/pricing', label: 'Pricing' },
];

export function Header({ dark = false }: { dark?: boolean }) {
  const ink = dark ? C.darkInk : C.ink;
  const ink80 = dark ? 'rgba(232,239,238,0.8)' : C.ink80;
  const ink08 = dark ? C.darkLine : C.ink08;
  const bg = dark ? 'rgba(10,14,14,0.72)' : 'rgba(255,255,255,0.75)';

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 40,
      backdropFilter: 'blur(18px) saturate(140%)',
      WebkitBackdropFilter: 'blur(18px) saturate(140%)',
      background: bg,
      borderBottom: `1px solid ${ink08}`,
    }}>
      {/* Announcement bar */}
      <div style={{
        background: dark ? '#0F1515' : C.ink,
        color: C.paper,
        padding: '8px 28px',
        fontFamily: FONT.mono,
        fontSize: 11,
        letterSpacing: '0.08em',
        textTransform: 'uppercase',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
      }}>
        <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.teal, display: 'inline-block', flexShrink: 0 }} />
        <span>New · Oral GLP-1 pills now prescribed by Clyne AI — from $149/mo</span>
        <span style={{ opacity: 0.45 }}>→</span>
        <Link href="/glp-1" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: 3 }}>
          Learn more
        </Link>
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '14px 28px',
        maxWidth: 1400,
        margin: '0 auto',
      }}>
        {/* Left: logo + nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 36 }}>
          <Link href="/" style={{ textDecoration: 'none' }}>
            <ClyneWordmark color={ink} height={22} />
          </Link>
          <nav style={{ display: 'flex', gap: 4 }}>
            {NAV_LINKS.map(l => (
              <Link key={l.href} href={l.href} style={{
                padding: '7px 14px',
                borderRadius: 999,
                color: ink80,
                fontFamily: FONT.sans,
                fontSize: 14,
                letterSpacing: '-0.01em',
                textDecoration: 'none',
              }}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right: CTA buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Link href="/chat" style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 14px',
            borderRadius: 999,
            background: dark ? 'rgba(47,164,160,0.14)' : C.tealMist,
            border: `1px solid ${C.teal}40`,
            color: C.tealDeep,
            fontFamily: FONT.sans,
            fontSize: 13,
            fontWeight: 500,
            textDecoration: 'none',
          }}>
            <Sparkle size={14} />
            Ask Clyne AI
          </Link>
          <button style={{
            width: 34, height: 34, borderRadius: 999,
            border: `1px solid ${ink08}`,
            background: 'transparent', color: ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <Search size={17} />
          </button>
          <button style={{
            width: 34, height: 34, borderRadius: 999,
            border: `1px solid ${ink08}`,
            background: 'transparent', color: ink,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
            <Cart size={17} />
          </button>
          <Link href="/intake/weight-loss" style={{
            padding: '8px 14px',
            borderRadius: 999,
            border: `1px solid ${ink}`,
            background: ink,
            color: dark ? C.dark : C.paper,
            fontFamily: FONT.sans,
            fontSize: 13,
            fontWeight: 500,
            textDecoration: 'none',
            letterSpacing: '-0.01em',
          }}>
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}
