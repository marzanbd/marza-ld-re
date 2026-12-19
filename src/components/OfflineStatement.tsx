import { ANDROID_DOWNLOAD_URL } from '../data/siteData';
import type { DetectedOS } from '../hooks/useDetectedPlatform';
import { AndroidIcon, WindowsIcon } from './PlatformIcons';

interface OfflineStatementProps {
  downloadUrl: string;
  os: DetectedOS;
}

export function OfflineStatement({ downloadUrl, os }: OfflineStatementProps) {
  const isAndroid = os === 'android';
  return (
    <section className="section-block section-statement" aria-labelledby="offline-heading">
      <div className="container">
        <h2 id="offline-heading" className="statement-display">
          100% free forever. Watch online or offline.
        </h2>

        <div className="statement-foot">
          <p className="statement-copy">
            Zero monthly fees and no paid VIP tiers. Stream in 4K Ultra HD or save full movies and series episodes straight to your Windows or Android Downloads.
          </p>
          <a href={isAndroid ? ANDROID_DOWNLOAD_URL : downloadUrl} className="btn btn--primary btn--os">
            {isAndroid ? <AndroidIcon size={16} /> : <WindowsIcon size={15} />}
            <span>{isAndroid ? 'Download for Android' : 'Download for Windows'}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
