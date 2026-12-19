import { useEffect, useState } from 'react';
import { ANDROID_DOWNLOAD_URL } from '../data/siteData';
import type { DetectedOS } from '../hooks/useDetectedPlatform';
import { AndroidIcon, WindowsIcon } from './PlatformIcons';

interface NavbarProps {
  downloadUrl: string;
  os: DetectedOS;
}

export function Navbar({ downloadUrl, os }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isAndroid = os === 'android';
  const ctaHref = isAndroid ? ANDROID_DOWNLOAD_URL : downloadUrl;
  const ctaLabel = isAndroid ? 'Download for Android' : 'Download for Windows';

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Marza Stream home">
          <span className="brand-mark" aria-hidden="true">
            <img src="/marza-logo-512.png" alt="" width={32} height={32} />
          </span>
          <span className="brand-wordmark">Marza Stream</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#explore">Catalog</a>
          <a href="#desktop">Desktop</a>
          <a href="#providers">Providers</a>
          <a href="#compare">Compare</a>
        </nav>

        <a href={ctaHref} className="btn btn--primary btn--compact btn--os">
          {isAndroid ? <AndroidIcon size={15} /> : <WindowsIcon size={14} />}
          <span>{ctaLabel}</span>
        </a>
      </div>
    </header>
  );
}
