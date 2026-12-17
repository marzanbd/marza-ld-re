(() => {
  const REPO = 'marzanbd/marza-ld-re';
  const FALLBACK_URL = `https://github.com/${REPO}/releases/latest/download/Marza-Stream-Setup.exe`;
  const CINEMETA = 'https://v3-cinemeta.strem.io';

  const FALLBACK_ITEMS = [
    {
      id: 'tt15239678',
      type: 'movie',
      name: 'Dune: Part Two',
      year: '2024',
      rating: '8.5',
      genres: ['Sci-Fi', 'Adventure'],
      description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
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
      description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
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
      description: 'A chemistry teacher diagnosed with terminal cancer partners with a former student to secure his family\'s future.',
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
      description: 'A thief who steals corporate secrets through dream-sharing technology is given the task of planting an idea.',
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
      description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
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
      description: 'Hundreds of cash-strapped players accept a strange invitation to compete in deadly children\'s games for a massive prize.',
      poster: 'https://images.metahub.space/poster/medium/tt10919420/img',
      bg: 'https://images.metahub.space/background/large/tt10919420/img',
    },
  ];

  // Header scroll state
  const header = document.getElementById('siteHeader');
  const syncHeader = () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
  };
  window.addEventListener('scroll', syncHeader, { passive: true });
  syncHeader();

  // Live GitHub Releases Download Resolver
  const downloadLinks = document.querySelectorAll('.js-download-link');
  const downloadLabels = document.querySelectorAll('.js-download-label');
  const versionEls = document.querySelectorAll('.js-version-text');
  const sizeEls = document.querySelectorAll('.js-size-text');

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
      const sizeMb = exe?.size ? `${(exe.size / (1024 * 1024)).toFixed(1)} MB` : '';

      downloadLinks.forEach((el) => el.setAttribute('href', url));
      if (tag) {
        downloadLabels.forEach((el) => {
          el.textContent = `Download for Windows (${tag})`;
        });
        versionEls.forEach((el) => {
          el.textContent = tag;
        });
      }
      if (sizeMb) {
        sizeEls.forEach((el) => {
          el.textContent = ` · ${sizeMb}`;
        });
      }
    } catch {
      // Keep direct stable release download link
    }
  }

  // Hero Backdrop Rotator
  const imgA = document.getElementById('heroBackdropA');
  const imgB = document.getElementById('heroBackdropB');
  const titleEl = document.getElementById('heroFilmTitle');
  const metaEl = document.getElementById('heroFilmMeta');
  const barsEl = document.getElementById('heroBars');

  let slides = [...FALLBACK_ITEMS];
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
      metaEl.textContent = [item.year, item.rating ? `IMDb ${item.rating}` : ''].filter(Boolean).join(' · ');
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

  // Horizontal OTT Rail, Spotlight Card & Preview Modal
  const catalogRail = document.getElementById('catalogRail');
  const railPrev = document.getElementById('railPrev');
  const railNext = document.getElementById('railNext');
  const catTabs = document.querySelectorAll('.cat-tab');

  const spotlightCard = document.getElementById('spotlightCard');
  const spotlightBg = document.getElementById('spotlightBg');
  const spotlightMeta = document.getElementById('spotlightMeta');
  const spotlightTitle = document.getElementById('spotlightTitle');
  const spotlightDesc = document.getElementById('spotlightDesc');

  const modal = document.getElementById('movieModal');
  const modalClose = document.getElementById('movieModalClose');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalDesc = document.getElementById('modalDesc');

  const buckets = {
    trending: [...FALLBACK_ITEMS],
    movies: FALLBACK_ITEMS.filter((x) => x.type === 'movie'),
    series: FALLBACK_ITEMS.filter((x) => x.type === 'series'),
    action: FALLBACK_ITEMS.filter((x) => (x.genres || []).some((g) => /action|sci-fi|thriller/i.test(g))),
  };
  let activeCat = 'trending';
  let activeSpotlight = FALLBACK_ITEMS[0];

  function updateSpotlight(item) {
    if (!item) return;
    activeSpotlight = item;
    if (spotlightBg) spotlightBg.src = item.bg || item.poster;
    if (spotlightTitle) spotlightTitle.textContent = item.name;
    if (spotlightMeta) {
      spotlightMeta.textContent = [
        item.year,
        item.rating ? `★ ${item.rating}` : '',
        ...(item.genres || []).slice(0, 2),
      ]
        .filter(Boolean)
        .join(' · ');
    }
    if (spotlightDesc) {
      spotlightDesc.textContent =
        item.description || 'Stream in up to 4K Ultra HD or download offline inside the Marza Stream Windows app.';
    }
  }

  function openMovieModal(item) {
    if (!modal || !item) return;
    if (modalBackdrop) modalBackdrop.src = item.bg || item.poster;
    if (modalTitle) modalTitle.textContent = item.name;
    if (modalMeta) {
      modalMeta.innerHTML = '';
      if (item.rating) {
        const r = document.createElement('span');
        r.className = 'rating-tag';
        r.textContent = `★ ${item.rating}`;
        modalMeta.appendChild(r);
      }
      const rest = [item.year, item.type === 'series' ? 'Series' : 'Movie', ...(item.genres || []).slice(0, 3)].filter(Boolean);
      rest.forEach((txt) => {
        const s = document.createElement('span');
        s.textContent = `· ${txt}`;
        modalMeta.appendChild(s);
      });
    }
    if (modalDesc) {
      modalDesc.textContent =
        item.description || 'Stream in up to 4K Ultra HD or download offline inside the Marza Stream Windows app.';
    }
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeMovieModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  function renderCatalog(catKey) {
    activeCat = catKey;
    const isRanked = catKey === 'trending';
    const list = (buckets[catKey] && buckets[catKey].length ? buckets[catKey] : buckets.trending).slice(0, isRanked ? 10 : 14);
    if (!catalogRail) return;
    catalogRail.innerHTML = '';
    catalogRail.scrollLeft = 0;

    if (list[0]) updateSpotlight(list[0]);

    list.forEach((item, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `ott-poster-card${isRanked ? ' is-ranked' : ''}`;
      card.addEventListener('click', () => openMovieModal(item));
      card.addEventListener('mouseenter', () => updateSpotlight(item));

      if (isRanked) {
        const rank = document.createElement('span');
        rank.className = 'ott-rank-num';
        rank.setAttribute('aria-hidden', 'true');
        rank.textContent = String(idx + 1);
        card.appendChild(rank);
      }

      const media = document.createElement('div');
      media.className = 'ott-poster-media';

      const img = document.createElement('img');
      img.src = item.poster;
      img.alt = item.name;
      img.loading = 'lazy';
      img.onerror = () => {
        card.style.display = 'none';
      };
      media.appendChild(img);

      if (item.rating) {
        const rating = document.createElement('span');
        rating.className = 'ott-poster-rating';
        rating.textContent = `★ ${item.rating}`;
        media.appendChild(rating);
      }

      const playOverlay = document.createElement('div');
      playOverlay.className = 'ott-poster-play';
      playOverlay.innerHTML =
        '<span class="ott-play-circle"><svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="7 4 20 12 7 20 7 4"/></svg></span>';
      media.appendChild(playOverlay);

      const title = document.createElement('span');
      title.className = 'ott-poster-title';
      title.textContent = item.name;

      const sub = document.createElement('span');
      sub.className = 'ott-poster-sub';
      sub.textContent = [item.year, item.genres?.[0] || (item.type === 'series' ? 'Series' : 'Movie')]
        .filter(Boolean)
        .join(' · ');

      card.appendChild(media);
      card.appendChild(title);
      card.appendChild(sub);
      catalogRail.appendChild(card);
    });
  }

  if (railPrev && catalogRail) {
    railPrev.addEventListener('click', () => {
      catalogRail.scrollBy({ left: -640, behavior: 'smooth' });
    });
  }
  if (railNext && catalogRail) {
    railNext.addEventListener('click', () => {
      catalogRail.scrollBy({ left: 640, behavior: 'smooth' });
    });
  }

  if (spotlightCard) {
    spotlightCard.addEventListener('click', () => openMovieModal(activeSpotlight));
    spotlightCard.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMovieModal(activeSpotlight);
      }
    });
  }

  catTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-cat') || 'trending';
      catTabs.forEach((t) => {
        const isSel = t === tab;
        t.classList.toggle('active', isSel);
        t.setAttribute('aria-selected', isSel ? 'true' : 'false');
      });
      renderCatalog(key);
    });
  });

  if (modal && modalClose) {
    modalClose.addEventListener('click', closeMovieModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeMovieModal();
    });
  }

  async function loadLiveCatalog() {
    try {
      const [movRes, serRes] = await Promise.all([
        fetch(`${CINEMETA}/catalog/movie/top.json`),
        fetch(`${CINEMETA}/catalog/series/top.json`),
      ]);
      const movJson = movRes.ok ? await movRes.json() : { metas: [] };
      const serJson = serRes.ok ? await serRes.json() : { metas: [] };

      const mapMeta = (m, type) => ({
        id: m.id,
        type,
        name: m.name || '',
        year: String(m.releaseInfo || '').slice(0, 4),
        rating: m.imdbRating ? String(m.imdbRating) : '',
        genres: Array.isArray(m.genres) ? m.genres : [],
        description: String(m.description || ''),
        poster: m.id ? `https://images.metahub.space/poster/medium/${m.id}/img` : m.poster || '',
        bg: m.id ? `https://images.metahub.space/background/large/${m.id}/img` : m.background || '',
      });

      const movies = (movJson.metas || []).filter((m) => m.id && m.name && m.poster).slice(0, 24).map((m) => mapMeta(m, 'movie'));
      const series = (serJson.metas || []).filter((m) => m.id && m.name && m.poster).slice(0, 24).map((m) => mapMeta(m, 'series'));

      const interleaved = [];
      for (let i = 0; i < 12; i++) {
        if (movies[i]) interleaved.push(movies[i]);
        if (series[i]) interleaved.push(series[i]);
      }

      if (interleaved.length) buckets.trending = interleaved.slice(0, 10);
      if (movies.length) buckets.movies = movies.slice(0, 14);
      if (series.length) buckets.series = series.slice(0, 14);
      const actionPool = [...movies, ...series].filter((x) =>
        x.genres.some((g) => /action|sci-fi|adventure|thriller/i.test(g))
      );
      if (actionPool.length) buckets.action = actionPool.slice(0, 14);

      renderCatalog(activeCat);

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
      // Fallback catalog already rendered
    }
  }

  // FAQ Accordion
  document.querySelectorAll('#faqList .faq-item').forEach((item) => {
    const btn = item.querySelector('.faq-q');
    if (!btn) return;
    btn.addEventListener('click', () => {
      const willOpen = !item.classList.contains('open');
      document.querySelectorAll('#faqList .faq-item').forEach((other) => {
        other.classList.remove('open');
        const ob = other.querySelector('.faq-q');
        if (ob) ob.setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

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
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modal?.classList.contains('open')) closeMovieModal();
      if (lightbox?.classList.contains('open')) setLightbox(false);
    }
  });

  renderCatalog('trending');
  renderBars();
  restartSlideTimer();
  resolveLatestRelease();
  loadLiveCatalog();
})();
