import { useEffect } from 'react';
import { Download, X } from 'lucide-react';
import type { CatalogItem } from '../types/catalog';

interface MovieModalProps {
  item: CatalogItem | null;
  downloadUrl: string;
  onClose: () => void;
}

export function MovieModal({ item, downloadUrl, onClose }: MovieModalProps) {
  useEffect(() => {
    if (!item) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="movie-modal">
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close title preview"
        >
          <X size={18} strokeWidth={2} aria-hidden="true" />
        </button>

        <div className="movie-modal-media">
          <img src={item.bg || item.poster} alt="" width={1280} height={720} />
          <div className="movie-modal-scrim" />
        </div>

        <div className="movie-modal-body">
          <h3 id="modal-title">{item.name}</h3>
          <div className="movie-modal-meta">
            {item.rating && <span className="num">IMDb {item.rating}</span>}
            {item.year && <span className="num">{item.year}</span>}
            <span>{item.type === 'series' ? 'Series' : 'Movie'}</span>
            {item.genres.slice(0, 2).map((genre) => (
              <span key={genre}>{genre}</span>
            ))}
          </div>
          <p className="movie-modal-desc">
            {item.description ||
              'Watch in 4K Ultra HD or save offline inside the Marza Stream Windows app.'}
          </p>
          <a href={downloadUrl} className="btn btn--primary">
            <Download size={16} strokeWidth={2} aria-hidden="true" />
            <span>Watch in Marza Stream</span>
          </a>
        </div>
      </div>
    </div>
  );
}
