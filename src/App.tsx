import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CountdownStrip } from './components/CountdownStrip';
import { CernNumbers } from './components/CernNumbers';
import { SponsorSection } from './components/SponsorSection';
import { GallerySection } from './components/GallerySection';
import { Itinerary } from './components/Itinerary';
import { HotelsSection } from './components/HotelsSection';
import { RouteMap } from './components/RouteMap';
import { Footer } from './components/Footer';

export function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#faf7f2] text-slate-900">
        <Navbar />
        <main>
          <Hero />
          <CountdownStrip />
          <CernNumbers />
          <SponsorSection />
          <GallerySection />
          <Itinerary />
          <HotelsSection />
          <RouteMap />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
