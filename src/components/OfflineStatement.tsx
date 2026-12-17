import { Download } from 'lucide-react';

interface OfflineStatementProps {
  downloadUrl: string;
}

export function OfflineStatement({ downloadUrl }: OfflineStatementProps) {
  return (
    <section className="section-block section-statement" aria-labelledby="offline-heading">
      <div className="container">
        <h2 id="offline-heading" className="statement-display">
          100% free forever. Watch online or offline.
        </h2>

        <div className="statement-foot">
          <p className="statement-copy">
            Zero monthly fees and no paid VIP tiers. Stream in 4K Ultra HD or save full movies and series episodes straight to your Windows Downloads folder.
          </p>
          <a href={downloadUrl} className="btn btn--primary">
            <Download size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>Download free</span>
          </a>
        </div>
      </div>
    </section>
  );
}
