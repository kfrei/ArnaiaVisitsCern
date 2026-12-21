import { useCallback, useEffect, useState } from 'react';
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
import { ParentsTeaser } from './components/ParentsTeaser';
import { Footer } from './components/Footer';
import { ParentsPage } from './pages/ParentsPage';

function normalizePath(p: string) {
  return p === '/parents' || p === '/parents/' ? '/parents' : '/';
}

export function App() {
  const [path, setPath] = useState<string>(() => normalizePath(window.location.pathname));

  useEffect(() => {
    const onPop = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const nextPath = normalizePath(rawPath || '/');
    const search = window.location.search;
    const nextUrl = `${nextPath}${search}${hash ? `#${hash}` : ''}`;

    window.history.pushState({}, '', nextUrl);
    setPath(nextPath);

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#faf7f2] text-slate-900">
        <Navbar currentPath={path} onNavigate={navigate} />
        <main>
          {path === '/parents' ? (
            <ParentsPage onBackHome={() => navigate('/')} />
          ) : (
            <>
              <Hero />
              <CountdownStrip />
              <CernNumbers />
              <SponsorSection />
              <GallerySection />
              <Itinerary />
              <HotelsSection />
              <RouteMap />
              <ParentsTeaser onOpenParents={() => navigate('/parents')} />
            </>
          )}
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
