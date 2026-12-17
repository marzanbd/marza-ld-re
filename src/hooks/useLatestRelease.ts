import { useEffect, useState } from 'react';
import { FALLBACK_DOWNLOAD_URL, RELEASE_REPO } from '../data/siteData';
import type { ReleaseInfo } from '../types/catalog';

interface GitHubAsset {
  name?: string;
  browser_download_url?: string;
  size?: number;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  assets?: GitHubAsset[];
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>({
    tag: '',
    downloadUrl: FALLBACK_DOWNLOAD_URL,
    sizeLabel: '',
  });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const res = await fetch(`https://api.github.com/repos/${RELEASE_REPO}/releases/latest`, {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return;
        const data = (await res.json()) as GitHubReleaseResponse;
        if (cancelled) return;
        const tag = String(data.tag_name ?? '').trim();
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const exe =
          assets.find((a) => /setup.*\.exe$/i.test(a.name ?? '')) ??
          assets.find((a) => /\.exe$/i.test(a.name ?? ''));
        const sizeLabel = exe?.size ? `${(exe.size / (1024 * 1024)).toFixed(1)}\u00a0MB` : '';
        setRelease({
          tag,
          downloadUrl: exe?.browser_download_url ?? FALLBACK_DOWNLOAD_URL,
          sizeLabel,
        });
      } catch {
        // Fallback direct download URL stays active
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return release;
}
