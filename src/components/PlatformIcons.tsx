import { ANDROID_DOWNLOAD_URL } from '../data/siteData';
import type { DetectedOS } from '../hooks/useDetectedPlatform';
import type { ReleaseInfo } from '../types/catalog';

export function WindowsIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M2 3.5h9v8.2H2V3.5zm10.5 0H22v8.2h-9.5V3.5zM2 13.1h9V21H2v-7.9zm10.5 0H22V21h-9.5v-7.9z" />
    </svg>
  );
}

export function AndroidIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.43 11.43 0 0 0-8.94 0L5.65 5.67c-.19-.28-.54-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C3.52 11.09 1.65 13.86 1.5 17h21c-.15-3.14-2.02-5.91-4.9-7.52zM7 14a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm10 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
    </svg>
  );
}

interface PlatformDownloadButtonsProps {
  os: DetectedOS;
  release: ReleaseInfo;
  className?: string;
}

export function PlatformDownloadButtons({ os, release, className }: PlatformDownloadButtonsProps) {
  const androidPrimary = os === 'android';
  const winLabel = release.tag ? `Download for Windows (${release.tag})` : 'Download for Windows';
  const androidLabel = 'Download for Android';

  const winBtn = (
    <a
      key="win"
      href={release.downloadUrl}
      className={`btn ${androidPrimary ? 'btn--ghost' : 'btn--primary'} btn--os`}
    >
      <WindowsIcon size={15} />
      <span>{winLabel}</span>
    </a>
  );

  const androidBtn = (
    <a
      key="android"
      href={ANDROID_DOWNLOAD_URL}
      className={`btn ${androidPrimary ? 'btn--primary' : 'btn--ghost'} btn--os`}
    >
      <AndroidIcon size={16} />
      <span>{androidLabel}</span>
    </a>
  );

  return (
    <div className={className}>
      {androidPrimary ? [androidBtn, winBtn] : [winBtn, androidBtn]}
    </div>
  );
}
