(() => {
  const REPO = 'marzanbd/marza-ld-re';
  const FALLBACK_URL = `https://github.com/${REPO}/releases/latest/download/Marza-Stream-Setup.exe`;

  const downloadLinks = document.querySelectorAll('.js-download-link');
  const downloadLabels = document.querySelectorAll('.js-download-label');
  const versionEls = document.querySelectorAll('.js-version-text');
  const sizeEls = document.querySelectorAll('.js-size-text');

  function formatSize(bytes) {
    if (!bytes || !Number.isFinite(bytes)) return '';
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  async function resolveLatestRelease() {
    try {
      const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' },
      });
      if (!res.ok) return;
      const rel = await res.json();
      const tag = String(rel.tag_name || '').trim();
      const assets = Array.isArray(rel.assets) ? rel.assets : [];
      const exe =
        assets.find((a) => /setup.*\.exe$/i.test(a.name || '')) ||
        assets.find((a) => /\.exe$/i.test(a.name || ''));

      const url = exe?.browser_download_url || FALLBACK_URL;
      const sizeStr = formatSize(exe?.size);

      downloadLinks.forEach((el) => {
        el.setAttribute('href', url);
      });
      if (tag) {
        downloadLabels.forEach((el) => {
          el.textContent = `Download for Windows (${tag})`;
        });
        versionEls.forEach((el) => {
          el.textContent = tag;
        });
      }
      if (sizeStr) {
        sizeEls.forEach((el) => {
          el.textContent = ` · ${sizeStr} · Windows 10 / 11 (64-bit)`;
        });
      }
    } catch {
      // Keep direct stable download URL fallback if GitHub API is rate-limited
    }
  }

  // Lightbox for full-size app screenshot inspection
  const trigger = document.getElementById('previewTrigger');
  const lightbox = document.getElementById('lightbox');
  const closeBtn = document.getElementById('lightboxClose');

  function setLightbox(open) {
    if (!lightbox) return;
    lightbox.classList.toggle('open', open);
    lightbox.setAttribute('aria-hidden', open ? 'false' : 'true');
  }

  if (trigger && lightbox) {
    trigger.addEventListener('click', () => setLightbox(true));
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setLightbox(true);
      }
    });
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) setLightbox(false);
    });
    if (closeBtn) closeBtn.addEventListener('click', () => setLightbox(false));
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('open')) {
        setLightbox(false);
      }
    });
  }

  resolveLatestRelease();
})();
