import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { DESKTOP_MOMENTS } from '../data/siteData';

interface DesktopShowcaseProps {
  onOpenLightbox: () => void;
}

export function DesktopShowcase({ onOpenLightbox }: DesktopShowcaseProps) {
  const [activeId, setActiveId] = useState(DESKTOP_MOMENTS[0].id);
  const [studioView, setStudioView] = useState(true);
  const current = DESKTOP_MOMENTS.find((m) => m.id === activeId) ?? DESKTOP_MOMENTS[0];

  return (
    <section className="section-block section-desktop" id="desktop" aria-labelledby="desktop-heading">
      <div className="container">
        <div className="section-head-split">
          <h2 id="desktop-heading">Built for Windows & Android, not a browser tab</h2>
          <p className="lead section-lead">
            One unified dark cinema experience across laptop and phone — with live audio switching, cloud sync, and offline downloads.
          </p>
        </div>

        <div className="showcase-view-bar" role="tablist" aria-label="Product photography view">
          <button
            type="button"
            role="tab"
            aria-selected={studioView}
            className={`tab-pill${studioView ? ' is-active' : ''}`}
            onClick={() => setStudioView(true)}
          >
            Windows + Android Studio Shot
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!studioView}
            className={`tab-pill${!studioView ? ' is-active' : ''}`}
            onClick={() => setStudioView(false)}
          >
            Full Desktop Interface
          </button>
        </div>

        <figure className="desktop-figure">
          <button
            type="button"
            className="desktop-frame-btn"
            onClick={onOpenLightbox}
            aria-label="Open full-size screenshot of Marza Stream on Windows"
          >
            <img
              src={studioView ? './assets/ecosystem-hero.jpg' : './assets/app-preview.jpg'}
              alt={
                studioView
                  ? 'Studio product photograph of Marza Stream running on a matte-black Windows laptop beside a flagship Android smartphone'
                  : 'Marza Stream Windows desktop application showing featured cinema banner, provider rail, and Continue Watching'
              }
              width={1920}
              height={1080}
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
