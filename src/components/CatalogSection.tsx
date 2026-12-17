import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import type { CatalogItem, CategoryKey } from '../types/catalog';

interface CatalogSectionProps {
  buckets: Record<CategoryKey, CatalogItem[]>;
  onSelect: (item: CatalogItem) => void;
}

const CATEGORIES: Array<{ key: CategoryKey; label: string }> = [
  { key: 'trending', label: 'Top 10' },
  { key: 'movies', label: 'Movies' },
  { key: 'series', label: 'Series' },
  { key: 'action', label: 'Action' },
];

export function CatalogSection({ buckets, onSelect }: CatalogSectionProps) {
  const [activeCat, setActiveCat] = useState<CategoryKey>('trending');
  const railRef = useRef<HTMLDivElement>(null);

  const items = buckets[activeCat]?.length ? buckets[activeCat] : buckets.trending;
  const isRanked = activeCat === 'trending';

  const scrollRail = (delta: number) => {
    railRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section className="section-block section-catalog" id="explore" aria-labelledby="explore-heading">
      <div className="container">
        <div className="section-head-split">
          <h2 id="explore-heading">Streaming right now</h2>

          <div className="catalog-toolbar">
            <div className="segmented-tabs" role="tablist" aria-label="Catalog categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={activeCat === cat.key}
                  className={`tab-pill${activeCat === cat.key ? ' is-active' : ''}`}
                  onClick={() => {
                    setActiveCat(cat.key);
                    if (railRef.current) railRef.current.scrollLeft = 0;
                  }}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="rail-nav" aria-label="Scroll catalog">
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Scroll catalog left"
                onClick={() => scrollRail(-560)}
              >
                <ChevronLeft size={18} strokeWidth={1.8} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-circle-btn"
                aria-label="Scroll catalog right"
                onClick={() => scrollRail(560)}
              >
                <ChevronRight size={18} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="poster-rail" ref={railRef} tabIndex={0} aria-label="Featured titles">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`poster-card${isRanked ? ' is-ranked' : ''}`}
              onClick={() => onSelect(item)}
            >
              {isRanked && (
                <span className="poster-rank figure" aria-hidden="true">
                  {idx + 1}
                </span>
              )}
              <div className="poster-frame">
                <img
                  src={item.poster}
                  alt={item.name}
                  width={300}
                  height={450}
                  decoding="async"
                />
                {item.rating && <span className="poster-score num">{item.rating}</span>}
                <span className="poster-play" aria-hidden="true">
                  <Play size={16} fill="currentColor" strokeWidth={0} />
                </span>
              </div>
              <span className="poster-name">{item.name}</span>
              <span className="poster-meta">
                {item.year} {item.genres[0] ?? (item.type === 'series' ? 'Series' : 'Movie')}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
