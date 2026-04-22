import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { HeroSearch } from '@/components/home/hero-search';
import { Treatments } from '@/components/home/treatments';
import { AIFeature } from '@/components/home/ai-feature';
import { HowItWorks } from '@/components/home/how-it-works';
import { CompareTable } from '@/components/home/compare-table';
import { Testimonials, FAQ, FinalCTA, PressStrip } from '@/components/home/testimonials-faq-cta';
import { DEFAULT_ACCENT } from '@/lib/tokens';

const ACCENT = DEFAULT_ACCENT;

export default function HomePage() {
  return (
    <div style={{ background: '#ffffff', color: '#0B1010' }}>
      <Header />
      <HeroSearch accent={ACCENT} />
      <PressStrip />
      <Treatments accent={ACCENT} />
      <AIFeature accent={ACCENT} />
      <HowItWorks accent={ACCENT} />
      <CompareTable accent={ACCENT} />
      <Testimonials />
      <FAQ />
      <FinalCTA accent={ACCENT} />
      <Footer />
    </div>
  );
}
