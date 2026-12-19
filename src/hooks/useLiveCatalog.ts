import { useEffect, useState } from 'react';
import { CINEMETA_BASE, FALLBACK_ITEMS } from '../data/siteData';
import type { CatalogItem, CategoryKey } from '../types/catalog';

interface CinemetaMeta {
  id?: string;
  name?: string;
  releaseInfo?: string;
  imdbRating?: string | number;
  genres?: string[];
  description?: string;
  poster?: string;
  background?: string;
}

interface CinemetaResponse {
  metas?: CinemetaMeta[];
}

export interface LiveCatalogState {
  buckets: Record<CategoryKey, CatalogItem[]>;
  heroSlides: CatalogItem[];
}

const INITIAL_BUCKETS: Record<CategoryKey, CatalogItem[]> = {
  trending: FALLBACK_ITEMS,
  movies: FALLBACK_ITEMS.filter((item) => item.type === 'movie'),
  series: FALLBACK_ITEMS.filter((item) => item.type === 'series'),
  action: FALLBACK_ITEMS.filter((item) =>
    item.genres.some((g) => /action|sci-fi|thriller/i.test(g)),
  ),
};

function mapMeta(meta: CinemetaMeta, type: 'movie' | 'series'): CatalogItem {
  const id = String(meta.id ?? '');
  return {
    id,
    type,
    name: String(meta.name ?? ''),
    year: String(meta.releaseInfo ?? '').slice(0, 4),
    rating: meta.imdbRating ? String(meta.imdbRating) : '',
    genres: Array.isArray(meta.genres) ? meta.genres : [],
    description: String(meta.description ?? ''),
    poster: id ? `https://images.metahub.space/poster/medium/${id}/img` : String(meta.poster ?? ''),
    bg: id ? `https://images.metahub.space/background/large/${id}/img` : String(meta.background ?? ''),
  };
}

export function useLiveCatalog(): LiveCatalogState {
  const [state, setState] = useState<LiveCatalogState>({
    buckets: INITIAL_BUCKETS,
    heroSlides: FALLBACK_ITEMS,
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    async function catalog(type: string): Promise<CinemetaResponse> {
      try {
        const response = await fetch(CINEMETA_BASE + '/catalog/' + type + '/top.json', {
          signal: AbortSignal.any([controller.signal, AbortSignal.timeout(7000)]),
        });
        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data?.metas)) return { metas: data.metas.filter(Boolean) };
        }
      } catch { /* Each row has its own fallback. */ }
      return { metas: [] };
    }
    async function load() {
      try {
        const [movieData, seriesData] = await Promise.all([catalog('movie'), catalog('series')]);
        if (cancelled) return;

        const movies = (movieData.metas ?? [])
          .filter((m) => m.id && m.name && m.poster)
          .slice(0, 20)
          .map((m) => mapMeta(m, 'movie'));
        const series = (seriesData.metas ?? [])
          .filter((m) => m.id && m.name && m.poster)
          .slice(0, 20)
          .map((m) => mapMeta(m, 'series'));

        const mixed: CatalogItem[] = [];
        for (let i = 0; i < 10; i += 1) {
          if (movies[i]) mixed.push(movies[i]);
          if (series[i]) mixed.push(series[i]);
        }

        const actionPool = [...movies, ...series].filter((item) =>
          item.genres.some((g) => /action|sci-fi|adventure|thriller/i.test(g)),
        );

        const heroPool = [...movies, ...series]
          .filter((item) => item.bg && Number(item.rating || 0) >= 7.0)
          .slice(0, 6);

        setState({
          buckets: {
            trending: mixed.length ? mixed.slice(0, 10) : INITIAL_BUCKETS.trending,
            movies: movies.length ? movies.slice(0, 12) : INITIAL_BUCKETS.movies,
            series: series.length ? series.slice(0, 12) : INITIAL_BUCKETS.series,
            action: actionPool.length ? actionPool.slice(0, 12) : INITIAL_BUCKETS.action,
          },
          heroSlides: heroPool.length >= 3 ? heroPool : FALLBACK_ITEMS,
        });
      } catch {
        // Fallback items already displayed
      }
    }
    void load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, []);

  return state;
}
