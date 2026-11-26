import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { LearnCreateEarnSection } from './components/LearnCreateEarnSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { FeaturesSection } from './components/FeaturesSection';
import { CommunitySection } from './components/CommunitySection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#101827] text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#FF7900] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#101827]"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <LearnCreateEarnSection />
        <HowItWorksSection />
        <FeaturesSection />
        <CommunitySection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
