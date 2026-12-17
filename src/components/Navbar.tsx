import { useEffect, useState } from 'react';
import { Clapperboard, Download } from 'lucide-react';

interface NavbarProps {
  downloadUrl: string;
}

export function Navbar({ downloadUrl }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Marza Stream home">
          <span className="brand-mark" aria-hidden="true">
            <Clapperboard size={16} strokeWidth={2} />
          </span>
          <span className="brand-wordmark">Marza Stream</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#explore">Catalog</a>
          <a href="#desktop">Desktop</a>
          <a href="#providers">Providers</a>
          <a href="#compare">Compare</a>
        </nav>

        <a href={downloadUrl} className="btn btn--ghost btn--compact">
          <Download size={15} strokeWidth={2} aria-hidden="true" />
          <span>Download</span>
        </a>
      </div>
    </header>
  );
}
