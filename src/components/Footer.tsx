import { RELEASE_REPO } from '../data/siteData';
import type { ReleaseInfo } from '../types/catalog';

interface FooterProps {
  release: ReleaseInfo;
}

export function Footer({ release }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-colophon">
        <div className="footer-main">
          <span className="footer-brand">
            <img src="/marza-logo-512.png" alt="" className="footer-logo" width={28} height={28} />
            <span className="footer-wordmark">Marza Stream</span>
          </span>
          <p className="footer-note">
            Desktop cinema application for Windows 10 and Windows 11. Built for fast local playback, multi-audio switching, and offline downloads.
            {release.tag ? ` Current release ${release.tag}.` : ''}
          </p>
        </div>

        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#explore">Catalog</a>
          <a href="#desktop">Desktop</a>
          <a href="#providers">Providers</a>
          <a href="#compare">Compare</a>
          <a href="#faq">Questions</a>
          <a
            href={`https://github.com/${RELEASE_REPO}/releases`}
            target="_blank"
            rel="noreferrer"
          >
            Releases
          </a>
        </nav>
      </div>
    </footer>
  );
}
