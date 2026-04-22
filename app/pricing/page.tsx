import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ArrowRight } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ACCENT = DEFAULT_ACCENT;

const PLANS = [
  {
    n: 'Weight loss',
    sub: 'GLP-1 pills & injectables',
    price: '$149',
    interval: '/ mo',
    feat: [
      'Foundayo 3/7/14 mg titration',
      'AI titration coach',
      '24/7 physician access',
      'Free shipping',
    ],
    hi: true,
  },
  {
    n: 'Hair',
    sub: 'Regrow in 90 days',
    price: '$22',
    interval: '/ mo',
    feat: [
      'Topical minoxidil 5%',
      'Oral finasteride (men)',
      'Spironolactone (women)',
      'Photo progress tracking',
    ],
  },
  {
    n: 'Sexual wellness',
    sub: 'ED, libido, climax',
    price: '$12',
    interval: '/ mo',
    feat: [
      'Sildenafil / tadalafil',
      'Climax delay options',
      'Confidential shipping',
      'Physician review',
    ],
  },
  {
    n: 'Longevity',
    sub: 'NAD+, peptides, metabolic',
    price: '$89',
    interval: '/ mo',
    feat: [
      'NAD+ injectables',
      'Rapamycin protocols',
      'Peptide therapies',
      'Quarterly lab panels',
    ],
  },
];

export const metadata = {
  title: 'Pricing · Clyne',
};

export default function PricingPage() {
  return (
    <div style={{ background: C.paper, color: C.ink }}>
      <Header />
      <section style={{ padding: '96px 28px 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>
            Pricing
          </div>
          <h1 style={{
            fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em',
            fontSize: 'clamp(56px, 7vw, 104px)', lineHeight: 0.95, margin: '14px 0 0',
            textWrap: 'balance' as 'balance',
          }}>
            Pay for meds,<br />
            <span style={{ fontStyle: 'italic', color: ACCENT }}>not to talk.</span>
          </h1>
          <p style={{ fontFamily: FONT.sans, fontSize: 19, lineHeight: 1.5, color: C.ink60, maxWidth: 620, margin: '22px auto 0' }}>
            No membership fee. No hidden charges. Refunds on anything unshipped.
            Clyne AI and physician chat are included with any prescription.
          </p>
        </div>
      </section>

      <section style={{ padding: '40px 28px 96px' }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16 }}>
          {PLANS.map(p => (
            <div key={p.n} style={{
              padding: 28,
              background: p.hi ? C.ink : C.paper, color: p.hi ? C.paper : C.ink,
              border: `1px solid ${p.hi ? C.ink : C.ink08}`,
              display: 'flex', flexDirection: 'column', gap: 20,
            }}>
              <div>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', textTransform: 'uppercase', color: p.hi ? ACCENT : C.ink60 }}>
                  {p.hi ? 'MOST POPULAR' : 'FROM'}
                </div>
                <h3 style={{ fontFamily: FONT.sans, fontSize: 32, fontWeight: 500, letterSpacing: '-0.025em', marginTop: 8 }}>
                  {p.n}
                </h3>
                <div style={{ fontFamily: FONT.sans, fontSize: 14, color: p.hi ? 'rgba(255,255,255,0.55)' : C.ink60, marginTop: 4 }}>
                  {p.sub}
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
                <span style={{ fontFamily: FONT.sans, fontSize: 56, fontWeight: 500, letterSpacing: '-0.03em', color: p.hi ? ACCENT : C.ink, lineHeight: 1 }}>
                  {p.price}
                </span>
                <span style={{ fontFamily: FONT.sans, fontSize: 14, color: p.hi ? 'rgba(255,255,255,0.55)' : C.ink60 }}>
                  {p.interval}
                </span>
              </div>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 10 }}>
                {p.feat.map(f => (
                  <li key={f} style={{
                    fontFamily: FONT.sans, fontSize: 13,
                    color: p.hi ? 'rgba(255,255,255,0.8)' : C.ink80,
                    display: 'flex', alignItems: 'center', gap: 8,
                  }}>
                    <span style={{
                      width: 14, height: 14, borderRadius: 999,
                      background: p.hi ? ACCENT : C.tealMist,
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      color: p.hi ? C.dark : C.tealDeep,
                      fontSize: 9, flexShrink: 0,
                    }}>✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/intake/weight-loss" style={{
                marginTop: 'auto', padding: '12px 18px', textAlign: 'center' as 'center',
                background: p.hi ? ACCENT : C.ink, color: p.hi ? C.dark : C.paper,
                fontFamily: FONT.sans, fontSize: 14, fontWeight: 500,
                textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                Start free visit <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        {/* Add-ons row */}
        <div style={{ maxWidth: 1280, margin: '80px auto 0', padding: 28, background: C.bone, border: `1px solid ${C.ink08}` }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', flexWrap: 'wrap', gap: 14 }}>
            <div>
              <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: C.ink60 }}>WHAT'S INCLUDED</div>
              <h3 style={{ marginTop: 6, fontFamily: FONT.sans, fontSize: 24, fontWeight: 500, letterSpacing: '-0.02em', color: C.ink }}>
                Every plan. No upsells.
              </h3>
            </div>
            <Link href="/chat" style={{
              fontFamily: FONT.sans, fontSize: 13, color: C.tealDeep, textDecoration: 'underline',
              textUnderlineOffset: 3,
            }}>
              Ask the AI what's actually covered
            </Link>
          </div>
          <div style={{ marginTop: 22, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
            {[
              ['CLYNE AI', 'Unlimited concierge access'],
              ['PHYSICIAN', '24/7 messaging + e-sign Rx'],
              ['PHARMACY', 'Free 2-day shipping'],
              ['LAB PANEL', 'Quarterly, add-on if needed'],
            ].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ACCENT }}>{k}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 14, color: C.ink80, marginTop: 6, lineHeight: 1.5 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
