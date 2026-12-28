import { HeroSection, Navbar } from './components/NavbarAndHero';
import {
  BenefitsSection,
  ComparisonSection,
  HowItWorksSection,
  PillarsSection,
  SolutionsSection,
} from './components/SolutionsAndProcess';
import {
  FaqSection,
  FinalCtaSection,
  Footer,
  MidCtaSection,
  PortfolioMarqueeSection,
  RemoteFirstSection,
  TestimonialsSection,
} from './components/ShowcaseAndFooter';

export function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <BenefitsSection />
        <SolutionsSection />
        <HowItWorksSection />
        <ComparisonSection />
        <PillarsSection />
        <MidCtaSection />
        <TestimonialsSection />
        <RemoteFirstSection />
        <PortfolioMarqueeSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
