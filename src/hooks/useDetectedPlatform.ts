import { useEffect, useState } from 'react';

export type DetectedOS = 'windows' | 'android' | 'other';

function detectPlatform(): DetectedOS {
  if (typeof window === 'undefined') return 'windows';

  // Allow explicit preview testing via ?os=android or ?os=windows
  const override = new URLSearchParams(window.location.search).get('os')?.toLowerCase();
  if (override === 'android' || override === 'windows') return override;

  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const uaDataPlatform = (nav.userAgentData?.platform || '').toLowerCase();
  const ua = (navigator.userAgent || '').toLowerCase();
  const plat = (navigator.platform || '').toLowerCase();

  if (uaDataPlatform.includes('android') || ua.includes('android')) return 'android';
  if (uaDataPlatform.includes('win') || plat.includes('win') || ua.includes('windows')) return 'windows';
  return 'other';
}

export function useDetectedPlatform(): DetectedOS {
  const [os, setOs] = useState<DetectedOS>(() => detectPlatform());

  useEffect(() => {
    setOs(detectPlatform());
  }, []);

  return os;
}
