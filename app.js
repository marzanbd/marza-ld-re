(() => {
  const REPO = 'marzanbd/marza-ld-re';
  const FALLBACK_URL = `https://github.com/${REPO}/releases/latest/download/Marza-Stream-Setup.exe`;
  const CINEMETA = 'https://v3-cinemeta.strem.io';

  const FALLBACK_BACKDROPS = [
    {
      id: 'tt15239678',
      name: 'Dune: Part Two',
      year: '2024',
      rating: '8.5',
      bg: 'https://images.metahub.space/background/large/tt15239678/img',
    },
    {
      id: 'tt0816692',
      name: 'Interstellar',
      year: '2014',
      rating: '8.7',
      bg: 'https://images.metahub.space/background/large/tt0816692/img',
    },
    {
      id: 'tt1375666',
      name: 'Inception',
      year: '2010',
      rating: '8.8',
      bg: 'https://images.metahub.space/background/large/tt1375666/img',
    },
    {
      id: 'tt0903747',
      name: 'Breaking Bad',
      year: '2008',
      rating: '9.5',
      bg: 'https://images.metahub.space/background/large/tt0903747/img',
    },
    {
      id: 'tt15398776',
      name: 'Oppenheimer',
      year: '2023',
      rating: '8.3',
      bg: 'https://images.metahub.space/background/large/tt15398776/img',
    },
  ];

  // Header frosted scroll state
  const header = document.getElementById('siteHeader');
  const syncHeader = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Live GitHub Release Downloader
  const downloadLinks = document.querySelectorAll('.js-download-link');
  const downloadLabels = document.querySelectorAll('.js-download-label');
  const versionEls = document.querySelectorAll('.js-version-text');
  const sizeEls = document.querySelectorAll('.js-size-text');

  function formatSize(bytes) {
    if (!bytes || !Number.isFinite(bytes)) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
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

      downloadLinks.forEach((el) => el.setAttribute('href', url));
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
      // Keep direct stable release download URL
    }
  }

  // Live Hero Cinema Backdrop Rotator (Cinemeta API + smooth double-buffer crossfade)
  const imgA = document.getElementById('heroBackdropA');
  const imgB = document.getElementById('heroBackdropB');
  const titleEl = document.getElementById('heroFilmTitle');
  const metaEl = document.getElementById('heroFilmMeta');
  const barsEl = document.getElementById('heroBars');

  let slides = [...FALLBACK_BACKDROPS];
  let slideIdx = 0;
  let showingA = true;
  let slideTimer = null;

  function renderBars() {
    if (!barsEl) return;
    barsEl.innerHTML = '';
    slides.forEach((s, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `hero-bar-btn${i === slideIdx ? ' active' : ''}`;
      btn.setAttribute('aria-label', `Show ${s.name}`);
      btn.addEventListener('click', () => {
        showSlide(i);
        restartSlideTimer();
      });
      barsEl.appendChild(btn);
    });
  }

  function showSlide(nextIdx) {
    if (!slides.length || !imgA || !imgB) return;
    slideIdx = ((nextIdx % slides.length) + slides.length) % slides.length;
    const item = slides[slideIdx];
    const incoming = showingA ? imgB : imgA;
    const outgoing = showingA ? imgA : imgB;

    const loader = new Image();
    loader.onload = () => {
      incoming.src = item.bg;
      incoming.classList.add('active');
      outgoing.classList.remove('active');
      showingA = !showingA;
    };
    loader.src = item.bg;

    if (titleEl) titleEl.textContent = item.name;
    if (metaEl) {
      const parts = [item.year, item.rating ? `IMDb ${item.rating}` : ''].filter(Boolean);
      metaEl.textContent = parts.join(' · ');
    }
    if (barsEl) {
      barsEl.querySelectorAll('.hero-bar-btn').forEach((b, idx) => {
        b.classList.toggle('active', idx === slideIdx);
      });
    }
  }

  function restartSlideTimer() {
    if (slideTimer) window.clearInterval(slideTimer);
    slideTimer = window.setInterval(() => showSlide(slideIdx + 1), 6500);
  }

  function buildPosterTile(item) {
    const tile = document.createElement('div');
    tile.className = 'poster-tile';

    const img = document.createElement('img');
    img.src = item.poster;
    img.alt = item.name;
    img.loading = 'lazy';
    img.onerror = () => {
      tile.style.display = 'none';
    };

    const info = document.createElement('div');
    info.className = 'poster-tile-info';

    const name = document.createElement('span');
    name.className = 'poster-tile-name';
    name.textContent = item.name;

    const meta = document.createElement('span');
    meta.className = 'poster-tile-meta';
    meta.textContent = [item.year, item.rating ? `★ ${item.rating}` : ''].filter(Boolean).join(' · ');

    info.appendChild(name);
    info.appendChild(meta);
    tile.appendChild(img);
    tile.appendChild(info);
    return tile;
  }

  function populateMarquee(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el || !items.length) return;
    el.innerHTML = '';
    // Duplicate list once for seamless 50% infinite CSS loop
    [...items, ...items].forEach((item) => {
      el.appendChild(buildPosterTile(item));
    });
  }

  async function loadLiveCinemaCatalog() {
    try {
      const [movRes, serRes] = await Promise.all([
        fetch(`${CINEMETA}/catalog/movie/top.json`),
        fetch(`${CINEMETA}/catalog/series/top.json`),
      ]);
      const movJson = movRes.ok ? await movRes.json() : { metas: [] };
      const serJson = serRes.ok ? await serRes.json() : { metas: [] };

      const mapMeta = (m) => ({
        id: m.id,
        name: m.name || '',
        year: String(m.releaseInfo || '').slice(0, 4),
        rating: m.imdbRating ? String(m.imdbRating) : '',
        poster: m.id ? `https://images.metahub.space/poster/medium/${m.id}/img` : m.poster || '',
        bg: m.id ? `https://images.metahub.space/background/large/${m.id}/img` : m.background || '',
      });

      const movies = (movJson.metas || []).filter((m) => m.id && m.name && m.poster).slice(0, 16).map(mapMeta);
      const series = (serJson.metas || []).filter((m) => m.id && m.name && m.poster).slice(0, 16).map(mapMeta);

      if (movies.length) populateMarquee('movieMarquee', movies);
      if (series.length) populateMarquee('seriesMarquee', series);

      // Build rich rotating hero backdrops from high-rated live hits
      const heroPool = [...movies, ...series]
        .filter((x) => x.bg && Number(x.rating || 0) >= 7.0)
        .slice(0, 6);
      if (heroPool.length >= 3) {
        slides = heroPool;
        slideIdx = 0;
        renderBars();
        showSlide(0);
      }
    } catch {
      // Keep fallback hero slides if offline
    }
  }

  // Screenshot Lightbox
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
      if (e.key === 'Escape' && lightbox.classList.contains('open')) setLightbox(false);
    });
  }

  renderBars();
  restartSlideTimer();
  resolveLatestRelease();
  loadLiveCinemaCatalog();
})();
