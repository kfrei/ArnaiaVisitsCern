import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { GallerySection } from './components/GallerySection';
import { RouteMap } from './components/RouteMap';
import { Itinerary } from './components/Itinerary';
import { TicketsSection } from './components/TicketsSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <main>
        <Hero />
        <GallerySection />
        <RouteMap />
        <Itinerary />
        <TicketsSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
