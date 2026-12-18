import { useEffect, useState } from 'react';
import { CLOUDFLARE_MANIFEST_URL, FALLBACK_DOWNLOAD_URL, RELEASE_REPO } from '../data/siteData';
import type { ReleaseInfo } from '../types/catalog';

interface CloudflareManifest {
  windows?: {
    tag?: string;
    version?: string;
    url?: string;
    size?: number;
  };
}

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
    tag: 'v1.0.7',
    downloadUrl: FALLBACK_DOWNLOAD_URL,
    sizeLabel: '61.0\u00a0MB',
  });

  useEffect(() => {
    let cancelled = false;
    async function load() {
      // Primary: Cloudflare R2 global edge manifest
      try {
        const cfRes = await fetch(CLOUDFLARE_MANIFEST_URL, { headers: { Accept: 'application/json' } });
        if (cfRes.ok) {
          const data = (await cfRes.json()) as CloudflareManifest;
          if (!cancelled && data.windows?.url) {
            const tag = String(data.windows.tag || data.windows.version || '').trim();
            const sizeLabel = data.windows.size
              ? `${(data.windows.size / (1024 * 1024)).toFixed(1)}\u00a0MB`
              : '';
            setRelease({
              tag,
              downloadUrl: data.windows.url,
              sizeLabel,
            });
            return;
          }
        }
      } catch {
        // Fallback to GitHub below
      }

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
        // Fallback Cloudflare R2 direct URL stays active
      }
    }
    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  return release;
}
