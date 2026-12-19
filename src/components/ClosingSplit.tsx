import type { DetectedOS } from '../hooks/useDetectedPlatform';
import type { ReleaseInfo } from '../types/catalog';
import { PlatformDownloadButtons } from './PlatformIcons';

interface ClosingSplitProps {
  release: ReleaseInfo;
  os: DetectedOS;
  onOpenLightbox: () => void;
}

export function ClosingSplit({ release, os, onOpenLightbox }: ClosingSplitProps) {
  return (
    <section className="section-block section-close" aria-labelledby="close-heading">
      <div className="container close-split">
        <div className="close-copy">
          <h2 id="close-heading">Watch on Windows &amp; Android tonight</h2>
          <p className="lead">
            Install once for multi-provider streaming, live audio switching, cloud sync, and offline downloads — completely free.
          </p>

          <PlatformDownloadButtons os={os} release={release} className="close-actions" />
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
