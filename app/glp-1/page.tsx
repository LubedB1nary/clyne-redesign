import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ArrowRight } from '@/components/ui/icons';
import { C, FONT, DEFAULT_ACCENT } from '@/lib/tokens';

const ACCENT = DEFAULT_ACCENT;

const OPTIONS = [
  { n: 'Foundayo™', t: 'Oral semaglutide · FDA-approved', p: '$149/mo', tag: 'PILL', hi: true },
  { n: 'Wegovy® Pill', t: 'Brand oral semaglutide', p: '$199/mo', tag: 'PILL' },
  { n: 'Compounded semaglutide', t: 'Injectable · weekly', p: '$89/mo', tag: 'SHOT' },
];

export const metadata = { title: 'GLP-1 · Clyne' };

export default function GLP1() {
  return (
    <div style={{ background: C.paper, color: C.ink }}>
      <Header />
      <section style={{ padding: '80px 28px', textAlign: 'center' }}>
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          <div style={{ fontFamily: FONT.mono, fontSize: 11, letterSpacing: '0.14em', color: C.ink60, textTransform: 'uppercase' }}>
            GLP-1 HUB
          </div>
          <h1 style={{
            fontFamily: FONT.sans, fontWeight: 500, letterSpacing: '-0.04em',
            fontSize: 'clamp(56px, 7vw, 104px)', lineHeight: 0.95, margin: '14px 0 0',
            textWrap: 'balance' as 'balance',
          }}>
            GLP-1, <span style={{ fontStyle: 'italic', color: ACCENT }}>made accessible.</span>
          </h1>
          <p style={{ fontFamily: FONT.sans, fontSize: 19, lineHeight: 1.5, color: C.ink60, maxWidth: 620, margin: '22px auto 0' }}>
            Pills, injectables, and compounded options. All reviewed by a US-licensed physician.
            All shipped from a licensed pharmacy.
          </p>
        </div>
      </section>

      <section style={{ padding: '0 28px 96px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {OPTIONS.map(o => (
            <div key={o.n} style={{
              padding: 28, background: o.hi ? C.ink : C.paper, color: o.hi ? C.paper : C.ink,
              border: `1px solid ${o.hi ? C.ink : C.ink08}`,
              display: 'flex', flexDirection: 'column', gap: 16,
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  padding: '4px 8px', fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em',
                  background: o.hi ? `${ACCENT}22` : C.bone, color: o.hi ? ACCENT : C.ink80,
                }}>
                  {o.tag}
                </span>
                {o.hi && <span style={{ fontFamily: FONT.mono, fontSize: 10, letterSpacing: '0.14em', color: ACCENT }}>MOST POPULAR</span>}
              </div>
              <div>
                <div style={{ fontFamily: FONT.sans, fontSize: 30, fontWeight: 500, letterSpacing: '-0.025em' }}>{o.n}</div>
                <div style={{ fontFamily: FONT.sans, fontSize: 14, color: o.hi ? 'rgba(255,255,255,0.55)' : C.ink60, marginTop: 4 }}>{o.t}</div>
              </div>
              <div style={{ fontFamily: FONT.sans, fontSize: 40, fontWeight: 500, letterSpacing: '-0.03em', color: o.hi ? ACCENT : C.ink }}>
                {o.p}
              </div>
              <Link href="/products/foundayo" style={{
                marginTop: 'auto', padding: '12px 16px', textAlign: 'center' as 'center',
                background: o.hi ? ACCENT : C.ink, color: o.hi ? C.dark : C.paper,
                fontFamily: FONT.sans, fontSize: 14, fontWeight: 500,
                textDecoration: 'none',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              }}>
                Learn more <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
