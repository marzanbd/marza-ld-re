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
    tag: '',
    downloadUrl: FALLBACK_DOWNLOAD_URL,
    sizeLabel: '',
  });

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    const signal = () => AbortSignal.any([controller.signal, AbortSignal.timeout(6000)]);
    const validTag = (tag: string) => /^v?[0-9]+[.][0-9]+[.][0-9]+$/.test(tag);
    async function load() {
      // Primary: Cloudflare R2 global edge manifest
      try {
        const cfRes = await fetch(CLOUDFLARE_MANIFEST_URL, { signal: signal(), redirect: 'error', headers: { Accept: 'application/json' } });
        if (cfRes.ok) {
          const data = (await cfRes.json()) as CloudflareManifest;
          if (!cancelled && data.windows?.url === FALLBACK_DOWNLOAD_URL) {
            const tag = String(data.windows.tag || data.windows.version || '').trim();
            if (!validTag(tag)) throw new Error("Invalid version");
            const sizeLabel = data.windows.size && Number.isSafeInteger(data.windows.size) && data.windows.size > 0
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
          signal: signal(), redirect: 'error',
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return;
        const data = (await res.json()) as GitHubReleaseResponse;
        if (cancelled) return;
        const tag = String(data.tag_name ?? '').trim();
        const assets = Array.isArray(data.assets) ? data.assets : [];
        if (!validTag(tag)) return;
        const base = 'https://github.com/' + RELEASE_REPO + '/releases/download/' + tag + '/';
        const exe = assets.find(a => a?.browser_download_url === base + 'Marza-Stream-Setup.exe' ||
          a?.browser_download_url === base + 'Marza-Stream-Setup-' + tag.replace(/^v/, '') + '.exe');
        if (!exe || cancelled) return;
        const sizeLabel = exe.size && Number.isSafeInteger(exe.size) && exe.size > 0
          ? (exe.size / 1048576).toFixed(1) + ' MB' : '';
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
      controller.abort();
    };
  }, []);

  return release;
}
