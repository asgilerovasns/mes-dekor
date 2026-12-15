/* MES DEKOR — Tab Navigation, Catalog Filters, Lightbox & WhatsApp Quote Builder */

(() => {
  const VALID_TABS = [
    'anasayfa',
    'duvar-tipi',
    'restoran-tipi',
    'site-tipi',
    'villa-tipi',
    'cicek-cesitleri',
    'iletisim'
  ];

  const tabButtons = document.querySelectorAll('[data-tab-target]');
  const navTabButtons = document.querySelectorAll('.tab-btn[data-tab-target]');
  const tabPanels = document.querySelectorAll('.tab-panel[data-tab-panel]');

  function activateTab(tabId, { pushHash = true, scrollTop = true } = {}) {
    const target = VALID_TABS.includes(tabId) ? tabId : 'anasayfa';

    tabPanels.forEach((panel) => {
      const active = panel.dataset.tabPanel === target;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });

    navTabButtons.forEach((btn) => {
      const active = btn.dataset.tabTarget === target;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
      if (active) {
        btn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    });

    if (pushHash && window.location.hash !== `#${target}`) {
      history.pushState(null, '', `#${target}`);
    }

    if (scrollTop) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab(btn.dataset.tabTarget);
    });
  });

  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '');
    activateTab(hash || 'anasayfa', { pushHash: false, scrollTop: true });
  });

  // Initial route from URL hash
  const initialHash = window.location.hash.replace('#', '');
  activateTab(initialHash || 'anasayfa', { pushHash: false, scrollTop: false });

  // Botanical & Planter Catalog Filtering
  const filterBtns = document.querySelectorAll('.filter-btn[data-filter]');
  const catalogCards = document.querySelectorAll('.catalog-card[data-cat]');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      catalogCards.forEach((card) => {
        const show = filter === 'all' || card.dataset.cat === filter;
        card.classList.toggle('is-hidden', !show);
      });
    });
  });

  // Full-Screen Architectural Photo Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbCaption = document.getElementById('lightboxCaption');
  const lbClose = document.getElementById('lightboxClose');

  document.querySelectorAll('img[data-zoom]').forEach((img) => {
    img.addEventListener('click', () => {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      lbCaption.textContent = img.dataset.zoom || img.alt;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  lbClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // Interactive WhatsApp Quote Builder
  const quoteForm = document.getElementById('quoteForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('qName').value.trim();
      const category = document.getElementById('qCategory').value;
      const area = document.getElementById('qArea').value.trim();
      const city = document.getElementById('qCity').value.trim();
      const note = document.getElementById('qNote').value.trim();

      const lines = [
        'Merhaba MES DEKOR, web siteniz üzerinden proje teklifi almak istiyorum.',
        '',
        `• Uygulama Tipi: ${category}`,
        name ? `• İsim / Firma: ${name}` : null,
        city ? `• Şehir / Proje Konumu: ${city}` : null,
        area ? `• Tahmini Ölçü / Adet: ${area}` : null,
        note ? `• Proje Detayı: ${note}` : null
      ].filter(Boolean);

      const url = `https://wa.me/905528522863?text=${encodeURIComponent(lines.join('\n'))}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
