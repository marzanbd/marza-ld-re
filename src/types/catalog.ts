export type CategoryKey = 'trending' | 'movies' | 'series' | 'action';

export interface CatalogItem {
  id: string;
  type: 'movie' | 'series';
  name: string;
  year: string;
  rating: string;
  genres: string[];
  description: string;
  poster: string;
  bg: string;
}

export interface ReleaseInfo {
  tag: string;
  downloadUrl: string;
  sizeLabel: string;
}

export interface ProviderEntry {
  name: string;
  catalog: string;
  focus: string;
}

export interface DesktopMoment {
  id: string;
  label: string;
  title: string;
  detail: string;
  spec: string;
}

export interface ComparisonRow {
  feature: string;
  marza: string;
  moviebox: string;
  otherOtt: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}
