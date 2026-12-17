import { useEffect, useState } from 'react';
import { Download, Pause, Play, Smartphone } from 'lucide-react';
import type { CatalogItem, ReleaseInfo } from '../types/catalog';

interface CinemaHeroProps {
  slides: CatalogItem[];
  release: ReleaseInfo;
}

export function CinemaHero({ slides, release }: CinemaHeroProps) {
  const [index, setIndex] = useState(0);
  const [pausedByUser, setPausedByUser] = useState(false);
  const [hoveredOrFocused, setHoveredOrFocused] = useState(false);

  const safeIndex = slides.length ? index % slides.length : 0;
  const active = slides[safeIndex];
  const isPaused = pausedByUser || hoveredOrFocused;

  useEffect(() => {
    if (isPaused || slides.length < 2) return undefined;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [isPaused, slides.length]);

  const downloadLabel = release.tag
    ? `Download Free (${release.tag})`
    : 'Download Free for Windows';

  return (
    <section
      className="cinema-hero"
      id="download"
      aria-label="Marza Stream hero"
    >
      <div className="hero-backdrop-stage" aria-hidden="true">
        {slides.map((slide, i) => (
          <img
            key={slide.id}
            src={slide.bg}
            alt=""
            width={1920}
            height={1080}
            fetchPriority={i === 0 ? 'high' : 'auto'}
            className={`hero-backdrop-img${i === safeIndex ? ' is-active' : ''}`}
          />
        ))}
        <div className="hero-scrim" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <h1 className="hero-title">Movies, series and anime, completely free.</h1>
          <p className="lead hero-lead">
            4K playback on Windows with Bengali or Hindi dubs and offline downloads.
          </p>

          <div className="hero-actions">
            <a href={release.downloadUrl} className="btn btn--primary">
              <Download size={17} strokeWidth={2} aria-hidden="true" />
              <span>{downloadLabel}</span>
            </a>

            <button
              type="button"
              className="btn btn--ghost"
              disabled
              aria-disabled="true"
            >
              <Smartphone size={16} strokeWidth={1.9} aria-hidden="true" />
              <span>Android coming soon</span>
            </button>
          </div>

          <p className="hero-free-note">
            100% free platform for Windows 10 and 11, no subscription and no credit card.
          </p>
        </div>

        {active && (
          <div className="hero-caption-box" aria-live="polite">
            <div className="hero-caption-text" key={active.id}>
              <span className="hero-caption-name">{active.name}</span>
              <span className="hero-caption-year">
                {active.year} {active.rating ? `IMDb ${active.rating}` : ''}
              </span>
            </div>

            <div
              className="hero-controls"
              onMouseEnter={() => setHoveredOrFocused(true)}
              onMouseLeave={() => setHoveredOrFocused(false)}
              onFocus={() => setHoveredOrFocused(true)}
              onBlur={() => setHoveredOrFocused(false)}
            >
              <div className="hero-bars" role="tablist" aria-label="Featured cinema stills">
                {slides.map((slide, i) => (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={i === safeIndex}
                    aria-label={`Show ${slide.name}`}
                    className={`hero-bar${i === safeIndex ? ' is-active' : ''}`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>

              <button
                type="button"
                className="hero-pause-btn"
                aria-label={pausedByUser ? 'Resume backdrop rotation' : 'Pause backdrop rotation'}
                onClick={() => setPausedByUser((v) => !v)}
              >
                {pausedByUser ? (
                  <Play size={13} strokeWidth={2.2} aria-hidden="true" />
                ) : (
                  <Pause size={13} strokeWidth={2.2} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
