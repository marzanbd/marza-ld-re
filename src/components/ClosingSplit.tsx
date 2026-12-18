import { Download, Smartphone } from 'lucide-react';
import { ANDROID_DOWNLOAD_URL } from '../data/siteData';
import type { ReleaseInfo } from '../types/catalog';

interface ClosingSplitProps {
  release: ReleaseInfo;
  onOpenLightbox: () => void;
}

export function ClosingSplit({ release, onOpenLightbox }: ClosingSplitProps) {
  const label = release.tag ? `Download ${release.tag}` : 'Download for Windows';

  return (
    <section className="section-block section-close" aria-labelledby="close-heading">
      <div className="container close-split">
        <div className="close-copy">
          <h2 id="close-heading">Watch on Windows & Android tonight</h2>
          <p className="lead">
            Install once for multi-provider streaming, live audio switching, cloud sync, and offline downloads — completely free.
          </p>

          <div className="close-actions">
            <a href={release.downloadUrl} className="btn btn--primary">
              <Download size={17} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
            </a>

            <a href={ANDROID_DOWNLOAD_URL} className="btn btn--ghost">
              <Smartphone size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Download Android APK</span>
            </a>
          </div>
        </div>

        <div className="close-visual">
          <button
            type="button"
            className="close-screen-btn"
            onClick={onOpenLightbox}
            aria-label="Inspect Marza Stream desktop window"
          >
            <img
              src="./assets/ecosystem-hero.jpg"
              alt="Marza Stream running on Windows laptop and Android smartphone"
              width={1408}
              height={768}
              decoding="async"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
