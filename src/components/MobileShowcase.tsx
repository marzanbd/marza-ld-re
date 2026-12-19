import { ShieldCheck, Smartphone, Sparkles, WifiOff } from 'lucide-react';
import { ANDROID_DOWNLOAD_URL } from '../data/siteData';
import type { DetectedOS } from '../hooks/useDetectedPlatform';
import { AndroidIcon } from './PlatformIcons';

const ANDROID_POINTS = [
  {
    icon: Sparkles,
    title: 'Native 60/120fps Kotlin & Compose',
    detail: 'Zero webview lag. Instant poster scrolling, R8-compiled into a 10.0 MB APK with built-in FFmpeg multi-audio.',
  },
  {
    icon: Smartphone,
    title: 'YouTube-Style Player & Gesture Fullscreen',
    detail: 'Watch inline in portrait with episodes & recommendations below, or expand seamlessly to landscape with swipe volume & brightness.',
  },
  {
    icon: WifiOff,
    title: 'Offline Vault & Cloud Sync',
    detail: 'Download episodes for offline viewing and sign in with Google to sync Watch History & My List with your Windows PC.',
  },
  {
    icon: ShieldCheck,
    title: 'In-App Auto-Updates via Cloudflare',
    detail: 'Automatic update prompts delivered over Cloudflare global edge with resumable downloads.',
  },
];

export function MobileShowcase({ os }: { os: DetectedOS }) {
  return (
    <section className="section-block section-mobile" id="android" aria-labelledby="android-heading">
      <div className="container">
        <div className="section-head-split">
          <h2 id="android-heading">Native Android, built to match</h2>
          <p className="lead section-lead">
            The same free cinema library in your pocket — synced live with your Windows desktop through Google Sign-In.
          </p>
        </div>

        <div className="mobile-showcase-grid">
          <figure className="mobile-figure">
            <img
              src="./assets/android-showcase.jpg"
              alt="Two matte-black smartphones showcasing Marza Stream Android home screen and portrait video player"
              width={1408}
              height={768}
              loading="lazy"
              decoding="async"
              className="mobile-studio-img"
            />
          </figure>

          <div className="mobile-details">
            <ul className="mobile-highlights">
              {ANDROID_POINTS.map(({ icon: Icon, title, detail }) => (
                <li key={title} className="mobile-highlight-item">
                  <span className="mobile-highlight-icon" aria-hidden="true">
                    <Icon size={17} strokeWidth={2} />
                  </span>
                  <div className="mobile-highlight-copy">
                    <h3>{title}</h3>
                    <p>{detail}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mobile-cta-row">
              <a
                href={ANDROID_DOWNLOAD_URL}
                className={`btn ${os === 'android' ? 'btn--primary' : 'btn--ghost'} btn--os`}
              >
                <AndroidIcon size={17} />
                <span>Download for Android · 10.0 MB</span>
              </a>
              <span className="mobile-meta-note">Android 8.0+ · Nickname v2.0.0 · 100% Free</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
