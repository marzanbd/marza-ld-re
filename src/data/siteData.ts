import type {
  CatalogItem,
  ComparisonRow,
  DesktopMoment,
  FaqEntry,
  ProviderEntry,
} from '../types/catalog';

export const RELEASE_REPO = 'marzanbd/marza-ld-re';
export const CLOUDFLARE_MANIFEST_URL = 'https://marza-releases.johnsmith68268.workers.dev/manifest.json';
export const FALLBACK_DOWNLOAD_URL = 'https://marza-releases.johnsmith68268.workers.dev/download/Marza-Stream-Setup.exe';
export const ANDROID_DOWNLOAD_URL = 'https://marza-releases.johnsmith68268.workers.dev/download/Marza-Stream.apk';
export const CINEMETA_BASE = 'https://v3-cinemeta.strem.io';

export const FALLBACK_ITEMS: CatalogItem[] = [
  {
    id: 'tt15239678',
    type: 'movie',
    name: 'Dune: Part Two',
    year: '2024',
    rating: '8.5',
    genres: ['Sci-Fi', 'Adventure'],
    description:
      'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    poster: 'https://images.metahub.space/poster/medium/tt15239678/img',
    bg: 'https://images.metahub.space/background/large/tt15239678/img',
  },
  {
    id: 'tt0816692',
    type: 'movie',
    name: 'Interstellar',
    year: '2014',
    rating: '8.7',
    genres: ['Sci-Fi', 'Drama'],
    description:
      'A team of explorers travel through a wormhole in space to secure a new home for humanity.',
    poster: 'https://images.metahub.space/poster/medium/tt0816692/img',
    bg: 'https://images.metahub.space/background/large/tt0816692/img',
  },
  {
    id: 'tt0903747',
    type: 'series',
    name: 'Breaking Bad',
    year: '2008',
    rating: '9.5',
    genres: ['Crime', 'Drama'],
    description:
      'A chemistry teacher facing terminal illness partners with a former student to secure his family’s future.',
    poster: 'https://images.metahub.space/poster/medium/tt0903747/img',
    bg: 'https://images.metahub.space/background/large/tt0903747/img',
  },
  {
    id: 'tt1375666',
    type: 'movie',
    name: 'Inception',
    year: '2010',
    rating: '8.8',
    genres: ['Action', 'Sci-Fi'],
    description:
      'A thief skilled at entering dreams takes on one final job to plant an idea inside a target’s mind.',
    poster: 'https://images.metahub.space/poster/medium/tt1375666/img',
    bg: 'https://images.metahub.space/background/large/tt1375666/img',
  },
  {
    id: 'tt15398776',
    type: 'movie',
    name: 'Oppenheimer',
    year: '2023',
    rating: '8.3',
    genres: ['Biography', 'Drama'],
    description:
      'The story of physicist J. Robert Oppenheimer and his role in building the first atomic weapon.',
    poster: 'https://images.metahub.space/poster/medium/tt15398776/img',
    bg: 'https://images.metahub.space/background/large/tt15398776/img',
  },
  {
    id: 'tt10919420',
    type: 'series',
    name: 'Squid Game',
    year: '2021',
    rating: '8.0',
    genres: ['Action', 'Thriller'],
    description:
      'Hundreds of debt-ridden players accept an invitation to compete in childhood games for a massive cash prize.',
    poster: 'https://images.metahub.space/poster/medium/tt10919420/img',
    bg: 'https://images.metahub.space/background/large/tt10919420/img',
  },
];

export const PROVIDERS: ProviderEntry[] = [
  {
    name: 'MovieBox',
    catalog: 'Global movies, regional releases, and Bengali or Hindi dubs.',
    focus: 'Global cinema',
  },
  {
    name: '4KHDHub',
    catalog: 'High-bitrate 4K Ultra HD films with embedded multi-audio tracks.',
    focus: '4K multi-audio',
  },
  {
    name: 'Dramachi',
    catalog: 'Korean dramas, Asian television series, and full anime seasons.',
    focus: 'Drama and anime',
  },
  {
    name: 'DhakaFlix',
    catalog: 'Local BDIX library for fast streaming across Bangladesh.',
    focus: 'Local BDIX',
  },
  {
    name: 'CircleFTP',
    catalog: 'Direct local BDIX releases on supported Bangladesh ISPs.',
    focus: 'Local BDIX',
  },
];

export const DESKTOP_MOMENTS: DesktopMoment[] = [
  {
    id: 'feed',
    label: 'Home feed',
    title: 'Five catalogs arranged on one dark screen.',
    detail:
      'Browse trending releases, switch channels from the top rail, and keep adult titles and cam rips out of search and recommendations.',
    spec: 'Family filter active by default',
  },
  {
    id: 'audio',
    label: 'Multi-audio',
    title: 'Switch Bengali, Hindi, and English audio live.',
    detail:
      'Change dubbed tracks and subtitles directly inside the built-in player without reloading the video or losing your spot.',
    spec: '4K Ultra HD with instant track switching',
  },
  {
    id: 'offline',
    label: 'Offline downloads',
    title: 'Save movies and episodes straight to your PC.',
    detail:
      'Track live speed and progress in the Downloads tab, open the saved file anytime, and watch full-length videos without internet.',
    spec: 'Saved in Windows Downloads folder',
  },
  {
    id: 'resume',
    label: 'Continue watching',
    title: 'Reopen to the exact second you left off.',
    detail:
      'Your watch history, active episode, and playback timestamp stay saved across restarts, alongside one-click updates inside the app.',
    spec: 'Automatic in-app update checks',
  },
];

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    feature: 'Monthly cost',
    marza: '100% free, no subscription',
    moviebox: 'VIP required for new titles',
    otherOtt: 'Paid monthly plans',
  },
  {
    feature: 'Windows desktop app',
    marza: 'Dedicated lightweight app',
    moviebox: 'Mobile or browser only',
    otherOtt: 'Browser tabs or heavy wrappers',
  },
  {
    feature: 'Included providers',
    marza: 'Five providers in one library',
    moviebox: 'Single catalog',
    otherOtt: 'Split across separate subscriptions',
  },
  {
    feature: '4K and dubbed audio',
    marza: 'Live audio and subtitle switching',
    moviebox: 'Limited to single uploads',
    otherOtt: 'Locked by tier or region',
  },
  {
    feature: 'Offline downloads',
    marza: 'Saved directly to your PC',
    moviebox: 'Phone app only',
    otherOtt: 'Expiring app-locked files',
  },
  {
    feature: 'Local BDIX speed',
    marza: 'DhakaFlix and CircleFTP built in',
    moviebox: 'Not included',
    otherOtt: 'Not included',
  },
];

export const FAQ_ITEMS: FaqEntry[] = [
  {
    question: 'Is Marza Stream free to install on Windows?',
    answer:
      'Yes. Download the single Windows installer and start watching movies, series, and anime right away without a monthly subscription.',
  },
  {
    question: 'How do offline downloads work?',
    answer:
      'Select Download on any movie or episode to save it into your Windows Downloads folder and play it offline from the Downloads tab.',
  },
  {
    question: 'Does it include Bengali and Hindi dubbed audio?',
    answer:
      'Yes. Switch between Bengali, Hindi, English, and original audio tracks plus subtitles directly inside the player.',
  },
  {
    question: 'Will it run on an older or everyday Windows laptop?',
    answer:
      'Yes. The desktop app stays light on memory and CPU, keeping 1080p and 4K playback smooth on Windows 10 and Windows 11.',
  },
  {
    question: 'How do updates and Android support work?',
    answer:
      'Windows updates install inside the app in one click whenever a new release arrives. The Android version is currently in development.',
  },
];
