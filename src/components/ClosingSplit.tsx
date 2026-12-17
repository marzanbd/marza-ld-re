import { Download, Smartphone } from 'lucide-react';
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
          <h2 id="close-heading">Watch on Windows tonight</h2>
          <p className="lead">
            Install once for all five providers, multi-audio playback, and offline downloads.
          </p>

          <div className="close-actions">
            <a href={release.downloadUrl} className="btn btn--primary">
              <Download size={17} strokeWidth={2} aria-hidden="true" />
              <span>{label}</span>
            </a>

            <button type="button" className="btn btn--ghost" disabled aria-disabled="true">
              <Smartphone size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Android coming soon</span>
            </button>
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
              src="./assets/app-preview.jpg"
              alt=""
              width={1920}
              height={1032}
              decoding="async"
            />
          </button>
        </div>
      </div>
    </section>
  );
}
