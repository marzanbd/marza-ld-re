import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { DESKTOP_MOMENTS } from '../data/siteData';

interface DesktopShowcaseProps {
  onOpenLightbox: () => void;
}

export function DesktopShowcase({ onOpenLightbox }: DesktopShowcaseProps) {
  const [activeId, setActiveId] = useState(DESKTOP_MOMENTS[0].id);
  const current = DESKTOP_MOMENTS.find((m) => m.id === activeId) ?? DESKTOP_MOMENTS[0];

  return (
    <section className="section-block section-desktop" id="desktop" aria-labelledby="desktop-heading">
      <div className="container">
        <div className="section-head-split">
          <h2 id="desktop-heading">Built for Windows, not a browser tab</h2>
          <p className="lead section-lead">
            One dark desktop screen for browsing, live audio track switching, and offline downloads.
          </p>
        </div>

        <figure className="desktop-figure">
          <button
            type="button"
            className="desktop-frame-btn"
            onClick={onOpenLightbox}
            aria-label="Open full-size screenshot of Marza Stream on Windows"
          >
            <img
              src="./assets/app-preview.jpg"
              alt="Marza Stream Windows desktop application showing featured cinema banner, provider rail, and Continue Watching"
              width={1920}
              height={1032}
              className="desktop-screenshot"
            />
            <span className="zoom-pill" aria-hidden="true">
              <Maximize2 size={14} strokeWidth={2} />
              <span>Inspect screen</span>
            </span>
          </button>
        </figure>

        <div className="moment-switcher">
          <div className="moment-tabs" role="tablist" aria-label="Desktop app features">
            {DESKTOP_MOMENTS.map((moment) => (
              <button
                key={moment.id}
                type="button"
                role="tab"
                aria-selected={moment.id === activeId}
                className={`moment-tab${moment.id === activeId ? ' is-active' : ''}`}
                onClick={() => setActiveId(moment.id)}
              >
                {moment.label}
              </button>
            ))}
          </div>

          <div className="moment-panel well" role="tabpanel">
            <h3 className="moment-title">{current.title}</h3>
            <p className="moment-detail">{current.detail}</p>
            <span className="moment-spec">{current.spec}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
