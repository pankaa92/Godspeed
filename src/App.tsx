import {AboutSection} from './components/AboutSection';
import {ContactAndFooter} from './components/ContactAndFooter';
import {FleetSection} from './components/FleetSection';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {OfflineIndicator} from './components/OfflineIndicator';
import {RoutesAndEstimator} from './components/RoutesAndEstimator';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F4FAFF] text-slate-900">
      <Navbar />
      <main>
        <HeroSection />
        <RoutesAndEstimator />
        <FleetSection />
        <AboutSection />
        <ContactAndFooter />
      </main>
      <OfflineIndicator />
    </div>
  );
}
