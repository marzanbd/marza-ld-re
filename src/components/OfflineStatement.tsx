import { Download } from 'lucide-react';

interface OfflineStatementProps {
  downloadUrl: string;
}

export function OfflineStatement({ downloadUrl }: OfflineStatementProps) {
  return (
    <section className="section-block section-statement" aria-labelledby="offline-heading">
      <div className="container">
        <h2 id="offline-heading" className="statement-display">
          Completely free. Download and watch offline.
        </h2>

        <div className="statement-foot">
          <p className="statement-copy">
            No monthly subscription and no account required. Stream in 4K or save full movies and episodes straight to your Windows Downloads folder.
          </p>
          <a href={downloadUrl} className="btn btn--ghost">
            <Download size={16} strokeWidth={1.9} aria-hidden="true" />
            <span>Download free</span>
          </a>
        </div>
      </div>
    </section>
  );
}
