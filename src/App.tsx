import { useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { CinemaHero } from './components/CinemaHero';
import { ClosingSplit } from './components/ClosingSplit';
import { CompareSection } from './components/CompareSection';
import { DesktopAuthBridge } from './components/DesktopAuthBridge';
import { DesktopShowcase } from './components/DesktopShowcase';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { LightboxModal } from './components/LightboxModal';
import { MobileShowcase } from './components/MobileShowcase';
import { MovieModal } from './components/MovieModal';
import { Navbar } from './components/Navbar';
import { OfflineStatement } from './components/OfflineStatement';
import { ProvidersSection } from './components/ProvidersSection';
import { useDetectedPlatform } from './hooks/useDetectedPlatform';
import { useLatestRelease } from './hooks/useLatestRelease';
import { useLiveCatalog } from './hooks/useLiveCatalog';
import type { CatalogItem } from './types/catalog';

export function App() {
  if (typeof window !== 'undefined' && window.location.pathname.replace(/\/+$/, '') === '/auth') {
    return <DesktopAuthBridge />;
  }

  return <Landing />;
}

function Landing() {
  const os = useDetectedPlatform();
  const release = useLatestRelease();
  const { buckets, heroSlides } = useLiveCatalog();
  const [selectedTitle, setSelectedTitle] = useState<CatalogItem | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  return (
    <>
      <Navbar downloadUrl={release.downloadUrl} os={os} />

      <main id="top">
        <CinemaHero slides={heroSlides} release={release} os={os} />
        <CatalogSection buckets={buckets} onSelect={setSelectedTitle} />
        <DesktopShowcase onOpenLightbox={() => setLightboxOpen(true)} />
        <MobileShowcase os={os} />
        <ProvidersSection />
        <OfflineStatement downloadUrl={release.downloadUrl} os={os} />
        <CompareSection />
        <FaqSection />
        <ClosingSplit release={release} os={os} onOpenLightbox={() => setLightboxOpen(true)} />
      </main>

      <Footer release={release} />

      <MovieModal
        item={selectedTitle}
        downloadUrl={release.downloadUrl}
        onClose={() => setSelectedTitle(null)}
      />

      <LightboxModal open={lightboxOpen} onClose={() => setLightboxOpen(false)} />
    </>
  );
}

export default App;
