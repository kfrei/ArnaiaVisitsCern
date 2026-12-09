import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RouteMap } from './components/RouteMap';
import { Itinerary } from './components/Itinerary';
import { TicketsSection } from './components/TicketsSection';
import { GallerySection } from './components/GallerySection';
import { UsefulInfo } from './components/UsefulInfo';
import { RoadmapPreview } from './components/RoadmapPreview';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <RouteMap />
        <Itinerary />
        <TicketsSection />
        <GallerySection />
        <UsefulInfo />
        <RoadmapPreview />
      </main>
      <Footer />
    </div>
  );
}

export default App;
