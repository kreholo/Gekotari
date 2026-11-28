import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {
  CATEGORY_META,
  GUIDES,
  STATIC_TRUST_PAGES,
  buildCategoryEditorialHtml,
  buildGameEditorialHtml,
  buildHomepageEditorialHtml,
  getCategorySlug,
  renderGuideArticlePage,
  renderGuidesIndexPage,
  renderStaticFooter,
  renderStaticGameCard,
  renderStaticHeader,
  renderTrustPage,
} from './editorial-content.mjs';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const SITE = 'https://gekkotari.com';

const ROOT_STATIC_FILES = [
  '404.html',
  'admin.html',
  'ads.txt',
  'favicon.ico',
  'giris.html',
  'kayit.html',
  'kutuphane.html',
  'manifest.json',
  'robots.txt',
  'sw.js',
];

const STATIC_DIRS = ['assets', 'games'];

const HEADERS_FILE = `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()
  X-Frame-Options: SAMEORIGIN

/sw.js
  Cache-Control: public, max-age=0, must-revalidate

/assets/stub.swf
  Cache-Control: public, max-age=31536000, immutable

/assets/stub-as2.swf
  Cache-Control: public, max-age=31536000, immutable

/assets/stub.flv
  Cache-Control: public, max-age=31536000, immutable

/assets/stub.txt
  Cache-Control: public, max-age=31536000, immutable

/assets/icon-192.png
  Cache-Control: public, max-age=31536000, immutable

/assets/icon-512.png
  Cache-Control: public, max-age=31536000, immutable

/assets/icon-192.svg
  Cache-Control: public, max-age=31536000, immutable

/assets/apple-touch-icon.png
  Cache-Control: public, max-age=31536000, immutable

/assets/favicon-32.png
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400

/assets/css/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400

/assets/js/*
  Cache-Control: public, max-age=3600, stale-while-revalidate=86400
`;

function escapeAttr(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonScript(obj) {
  return JSON.stringify(obj).replace(/<\//g, '<\\/');
}

function loadCatalog() {
  const ctx = { window: {} };
  const raw = fs.readFileSync(path.join(ROOT, 'assets', 'js', 'games-data.js'), 'utf8');
  vm.runInNewContext(raw, ctx);
  return ctx.window.GEKKOTARI_DEFAULT_DATA;
}

function renderSimilarSidebarHtml(similarGames) {
  return similarGames
    .map((b) => {
      const gorselRaw = b.gorsel || '';
      const gorsel = gorselRaw.startsWith('http') ? gorselRaw : '/' + gorselRaw.replace(/^\/+/, '');
      const hasImg = gorselRaw && gorselRaw !== 'default_game.png';
      const renk = b.renk || CATEGORY_META[b.kategori_adi]?.color || '#2EE57A';
      return `<div class="game-card mb-2 p-2">
          <a href="/oyun/${b.slug}" class="d-flex align-items-center gap-2 text-decoration-none">
              <div style="width:58px;height:44px;border-radius:8px;overflow:hidden;background:linear-gradient(135deg, ${renk}, var(--bg-darker));display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative;">
                  <i class="${escapeAttr(b.ikon || 'fas fa-gamepad')} text-white"></i>
                  ${hasImg ? `<img src="${escapeAttr(gorsel)}" alt="${escapeAttr(b.oyun_adi)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';">` : ''}
              </div>
              <div class="flex-grow-1 overflow-hidden">
                  <h4 class="game-title mb-0" style="font-size:0.84rem;">${escapeAttr(b.oyun_adi)}</h4>
                  <span class="game-category d-block" style="font-size:0.72rem;">${escapeAttr(b.kategori_adi)}</span>
              </div>
              <span class="btn btn-play btn-sm px-2" style="width:auto;"><i class="fas fa-play"></i></span>
          </a>
      </div>`;
    })
    .join('');
}

function renderGamePageHtml(game, templateHtml, { allGames, categories, staticHeader, staticFooter }) {
  const canonicalUrl = `${SITE}/oyun/${game.slug}`;
  const title = `${game.oyun_adi} Oyna - Gekkotari`;
  const desc = game.aciklama || `${game.oyun_adi} oyununu Gekkotari üzerinde ücretsiz ve kurulumsuz oyna!`;
  const isSwf = String(game.oyun_linki || '').toLowerCase().endsWith('.swf');
  const mods = Array.isArray(game.modlar) ? game.modlar : [];
  const is2P = mods.includes('2 Kişilik');
  const catSlug = getCategorySlug(game.kategori_adi);

  const rawImg = String(game.gorsel || '');
  const cleanImg = rawImg.split('?')[0].toLowerCase();
  const isRasterImg = /\.(png|jpe?g|webp)$/i.test(cleanImg);
  const ogImage = isRasterImg
    ? (rawImg.startsWith('http') ? rawImg : `${SITE}/${rawImg.replace(/^\/+/, '')}`)
    : `${SITE}/assets/icon-512.png`;

  const videoGameSchema = {
    '@context': 'https://schema.org',
    '@type': 'VideoGame',
    name: game.oyun_adi,
    description: desc,
    genre: game.kategori_adi,
    playMode: is2P ? 'MultiPlayer' : 'SinglePlayer',
    gamePlatform: ['Web Browser', isSwf ? 'Flash (Ruffle WebAssembly)' : 'HTML5'],
    image: ogImage,
    url: canonicalUrl,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY', availability: 'https://schema.org/InStock' },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Ana Sayfa', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: game.kategori_adi, item: `${SITE}/kategori/${catSlug}` },
      { '@type': 'ListItem', position: 3, name: game.oyun_adi, item: canonicalUrl },
    ],
  };

  const headInject = `<base href="/">
    <script>window.__INITIAL_GAME_ID__ = ${JSON.stringify(String(game.id))};</script>
    <script type="application/ld+json">${escapeJsonScript(videoGameSchema)}</script>
    <script type="application/ld+json">${escapeJsonScript(breadcrumbSchema)}</script>`;

  const seriesGames = game.seri
    ? allGames.filter((g) => g.seri === game.seri)
    : [];
  const similarGames = allGames
    .filter((g) => g.kategori_adi === game.kategori_adi && String(g.id) !== String(game.id))
    .slice(0, 5);

  const editorialHtml = buildGameEditorialHtml(game, seriesGames);
  const similarHtml = renderSimilarSidebarHtml(similarGames);
  const platformHtml = (isSwf
    ? `<span class="badge bg-dark border border-secondary"><i class="fas fa-bolt text-warning me-1"></i>Flash (Klavye/Fare)</span>`
    : `<span class="badge bg-dark border border-secondary"><i class="fab fa-html5 text-info me-1"></i>HTML5 (PC &amp; Mobil)</span>`) +
    (is2P ? `<span class="badge bg-success"><i class="fas fa-user-friends me-1"></i>Aynı Ekranda 2 Kişilik</span>` : '');
  const tipText = game.ipucu && game.ipucu.trim().length > 10
    ? game.ipucu
    : 'Tam ekran veya Işıkları Kapat modunu kullanarak oyuna odaklanabilirsin.';

  return templateHtml
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeAttr(desc)}">`)
    .replace(/<meta name="keywords" content="[^"]*">/, `<meta name="keywords" content="${escapeAttr(game.anahtar_kelimeler || game.oyun_adi)}">`)
    .replace(/<link rel="canonical" id="canonicalLink" href="[^"]*">/, `<link rel="canonical" id="canonicalLink" href="${escapeAttr(canonicalUrl)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeAttr(title)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeAttr(desc)}">`)
    .replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${escapeAttr(canonicalUrl)}">`)
    .replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${escapeAttr(ogImage)}">`)
    .replace(/<meta name="twitter:title" content="[^"]*">/, `<meta name="twitter:title" content="${escapeAttr(title)}">`)
    .replace(/<meta name="twitter:description" content="[^"]*">/, `<meta name="twitter:description" content="${escapeAttr(desc)}">`)
    .replace(/<meta name="twitter:image" content="[^"]*">/, `<meta name="twitter:image" content="${escapeAttr(ogImage)}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(title)}</title>`)
    .replace('<!--SSR_HEAD_SLOT-->', headInject)
    .replace('<div id="siteHeaderMount"></div>', `<div id="siteHeaderMount">${staticHeader}</div>`)
    .replace('<div id="siteFooterMount"></div>', `<div id="siteFooterMount">${staticFooter}</div>`)
    .replace('<a href="/kategori.html" id="bcCatLink">Oyunlar</a>', `<a href="/kategori/${catSlug}" id="bcCatLink">${escapeAttr(game.kategori_adi)}</a>`)
    .replace('<span class="text-white fw-semibold" id="bcGameTitle">Oyun</span>', `<span class="text-white fw-semibold" id="bcGameTitle">${escapeAttr(game.oyun_adi)}</span>`)
    .replace('<i class="fas fa-gamepad"></i> Yükleniyor...', `<i class="${escapeAttr(game.ikon || 'fas fa-gamepad')}"></i> ${escapeAttr(game.oyun_adi)}`)
    .replace('<span id="etiketBadge" class="badge bg-success" style="font-size:0.86rem;padding:7px 11px;"></span>', `<span id="etiketBadge" class="badge bg-success" style="font-size:0.86rem;padding:7px 11px;">${escapeAttr(game.etiket || 'Popüler')}</span>`)
    .replace('<div class="d-flex align-items-center gap-2 flex-wrap" id="platformBadgesMount"></div>', `<div class="d-flex align-items-center gap-2 flex-wrap" id="platformBadgesMount">${platformHtml}</div>`)
    .replace('<p id="gameDescription" class="mb-2"></p>', `<p id="gameDescription" class="mb-2">${escapeAttr(desc)}</p>`)
    .replace('<div class="small text-muted" id="gameTipText"></div>', `<div class="small text-muted" id="gameTipText">${escapeAttr(tipText)}</div>`)
    .replace('<div class="control-badge-pill mb-2" id="gameControlsText"></div>', `<div class="control-badge-pill mb-2" id="gameControlsText"><i class="fas fa-gamepad"></i> <span>${escapeAttr(game.kontroller || 'Fare / Klavye')}</span></div>`)
    .replace('<div id="gameEditorialMount"></div>', `<div id="gameEditorialMount">${editorialHtml}</div>`)
    .replace('<div id="similarGamesContainer"></div>', `<div id="similarGamesContainer">${similarHtml}</div>`);
}

function buildPreRenderedIndexHtml(data, indexTemplate, staticHeader, staticFooter) {
  const games = (data.oyunlar || []).filter((g) => String(g.durum) !== '0');
  const categories = data.kategoriler || [];
  const sliders = data.slider || [];

  let sliderHtml = '';
  if (sliders.length > 0) {
    const indicators = sliders
      .map((_, i) => `<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${i}" ${i === 0 ? 'class="active"' : ''}></button>`)
      .join('');
    const slides = sliders
      .map(
        (s, i) => `<div class="carousel-item h-100 ${i === 0 ? 'active' : ''}">
            <div class="hero-slide h-100" style="background: radial-gradient(circle at 82% 25%, rgba(46,229,122,0.18), var(--bg-dark) 58%, var(--bg-darker) 100%);">
                <div class="hero-content">
                    <span class="badge bg-success mb-2"><i class="fas fa-star me-1"></i>ÖNE ÇIKAN</span>
                    <h2>${escapeAttr(s.baslik)}</h2>
                    <p>${escapeAttr(s.aciklama)}</p>
                    <div class="d-flex gap-2 flex-wrap">
                        <a href="/${String(s.link || 'kategori.html').replace(/^\/+/, '')}" class="btn btn-primary-custom px-4"><i class="fas fa-play me-2"></i>Keşfet</a>
                        <a href="/oyun.html?random=1" onclick="rastgeleOyunAc(); return false;" class="btn btn-outline-light px-3"><i class="fas fa-dice me-2"></i>Şansımı Dene</a>
                    </div>
                </div>
            </div>
        </div>`
      )
      .join('');
    sliderHtml = `<div id="heroCarousel" class="carousel slide h-100 d-flex flex-column justify-content-between" data-bs-ride="carousel" data-bs-interval="5500">
        <div class="carousel-inner flex-grow-1">${slides}</div>
        <div class="carousel-indicators" style="position:static;margin:0;padding:8px 0 12px;">${indicators}</div>
    </div>`;
  }

  const daily = games[0];
  const dailyHtml = daily
    ? `<div>
          <div class="d-flex justify-content-between align-items-center mb-2">
              <span class="badge bg-success"><i class="fas fa-calendar-day me-1"></i>GÜNÜN OYUNU</span>
          </div>
          <div class="d-flex gap-3 align-items-center mb-3">
              <div style="width:92px;height:68px;border-radius:10px;overflow:hidden;flex-shrink:0;background:var(--bg-darker);border:1px solid var(--border-color);position:relative;">
                  <img src="/${escapeAttr(String(daily.gorsel || '').replace(/^\/+/, ''))}" alt="${escapeAttr(daily.oyun_adi)}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;">
              </div>
              <div class="overflow-hidden">
                  <h5 class="mb-1 text-white fw-bold text-truncate">${escapeAttr(daily.oyun_adi)}</h5>
                  <div class="small text-muted">${escapeAttr(daily.kategori_adi)}</div>
              </div>
          </div>
          <p class="small text-muted mb-3">${escapeAttr(daily.aciklama)}</p>
      </div>
      <a href="/oyun/${daily.slug}" class="btn btn-primary-custom w-100"><i class="fas fa-play me-2"></i>Bugünün Oyununu Oyna</a>`
    : '';

  const catBadgesHtml = `<a href="/kategori.html" class="filter-btn active"><i class="fas fa-th me-1"></i>Tümü <span class="badge bg-dark ms-1">${games.length}</span></a>` +
    categories
      .map((kat) => {
        const count = games.filter((g) => g.kategori_adi === kat.kategori_adi).length;
        if (!count) return '';
        return `<a href="/kategori/${getCategorySlug(kat.kategori_adi)}" class="filter-btn"><i class="${escapeAttr(kat.ikon)} me-1"></i>${escapeAttr(kat.kategori_adi)} <span class="badge bg-dark ms-1">${count}</span></a>`;
      })
      .join('');

  const classics = games.slice(0, 30);
  const classicIds = new Set(classics.slice(0, 15).map((g) => g.id));
  const popularHtml5 = games.filter((g) => !String(g.oyun_linki || '').toLowerCase().endsWith('.swf')).slice(0, 15);
  const newest = games.filter((g) => parseInt(g.id, 10) >= 288 && !classicIds.has(g.id)).slice(0, 15);

  const editorialHtml = buildHomepageEditorialHtml(games, categories);

  return indexTemplate
    .replace('<div id="siteHeaderMount"></div>', `<div id="siteHeaderMount">${staticHeader}</div>`)
    .replace('<section class="hero-slider h-100" id="sliderSection"></section>', `<section class="hero-slider h-100" id="sliderSection">${sliderHtml}</section>`)
    .replace('<aside class="daily-spotlight-card" id="dailySpotlightMount"></aside>', `<aside class="daily-spotlight-card" id="dailySpotlightMount">${dailyHtml}</aside>`)
    .replace('<div class="d-flex flex-wrap gap-2" id="categoryBadgesArea"></div>', `<div class="d-flex flex-wrap gap-2" id="categoryBadgesArea">${catBadgesHtml}</div>`)
    .replace('<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="classicGamesGrid"></div>', `<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="classicGamesGrid">${classics.map((g) => renderStaticGameCard(g, 'col')).join('')}</div>`)
    .replace('<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="popularGamesGrid"></div>', `<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="popularGamesGrid">${popularHtml5.map((g) => renderStaticGameCard(g, 'col')).join('')}</div>`)
    .replace('<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="newGamesGrid"></div>', `<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="newGamesGrid">${newest.map((g) => renderStaticGameCard(g, 'col')).join('')}</div>`)
    .replace('<div id="homeEditorialMount"></div>', `<div id="homeEditorialMount">${editorialHtml}</div>`)
    .replace('<div id="siteFooterMount"></div>', `<div id="siteFooterMount">${staticFooter}</div>`);
}

function buildCategoryPageHtml(catName, games, categories, katTemplate, staticHeader, staticFooter) {
  const isAll = !catName;
  const meta = !isAll ? CATEGORY_META[catName] : null;
  const catSlug = meta ? meta.slug : '';
  const filtered = isAll ? games : games.filter((g) => g.kategori_adi === catName);
  const pageTitle = isAll ? 'Tüm Oyunlar - Gekkotari' : `${meta.title} - Gekkotari`;
  const pageDesc = isAll
    ? `Gekkotari oyun arşivi: ${games.length} doğrulanmış klasik Flash ve HTML5 oyununu filtrele ve hemen oyna.`
    : meta.metaDesc;
  const canonicalUrl = isAll ? `${SITE}/kategori.html` : `${SITE}/kategori/${catSlug}`;

  const catBarHtml = `<a href="/kategori.html" class="filter-btn ${isAll ? 'active' : ''}"><i class="fas fa-th me-1"></i> Tüm Kategoriler</a>` +
    categories
      .map((k) => {
        const s = getCategorySlug(k.kategori_adi);
        return `<a href="/kategori/${s}" class="filter-btn ${catName === k.kategori_adi ? 'active' : ''}"><i class="${escapeAttr(k.ikon)} me-1"></i> ${escapeAttr(k.kategori_adi)}</a>`;
      })
      .join('');

  const cardsHtml = filtered.slice(0, 25).map((g) => renderStaticGameCard(g, 'col')).join('');
  const relatedGuides = meta
    ? GUIDES.filter((g) => g.slug === meta.guideSlug || g.category.includes(catName))
    : GUIDES.slice(0, 3);
  const editorialHtml = isAll
    ? buildCategoryEditorialHtml('Aksiyon', games.slice(0, 6), GUIDES.slice(0, 3))
    : buildCategoryEditorialHtml(catName, filtered, relatedGuides);

  let html = katTemplate
    .replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${escapeAttr(pageDesc)}">`)
    .replace(/<link rel="canonical" id="canonicalLink" href="[^"]*">/, `<link rel="canonical" id="canonicalLink" href="${escapeAttr(canonicalUrl)}">`)
    .replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${escapeAttr(pageTitle)}">`)
    .replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${escapeAttr(pageDesc)}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeAttr(pageTitle)}</title>`)
    .replace('<div id="siteHeaderMount"></div>', `<div id="siteHeaderMount">${staticHeader}</div>`)
    .replace('<div class="category-filter-bar" id="categoryFilterBar"></div>', `<div class="category-filter-bar" id="categoryFilterBar">${catBarHtml}</div>`)
    .replace('<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="gamesListContainer"></div>', `<div class="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-5 g-3" id="gamesListContainer">${cardsHtml}</div>`)
    .replace('<div id="categoryEditorialMount"></div>', `<div id="categoryEditorialMount">${editorialHtml}</div>`)
    .replace('<div id="siteFooterMount"></div>', `<div id="siteFooterMount">${staticFooter}</div>`);

  if (!isAll) {
    html = html
      .replace('<i class="fas fa-gamepad"></i> Tüm Oyunlar', `<i class="${escapeAttr(meta.icon)}"></i> ${escapeAttr(meta.title)} (${filtered.length} oyun)`)
      .replace('document.addEventListener(\'DOMContentLoaded\', () => {', `window.__INITIAL_CATEGORY_NAME__ = ${JSON.stringify(catName)};\ndocument.addEventListener('DOMContentLoaded', () => {`);
  }
  return html;
}

function buildSitemapXml(categories, games) {
  const urls = [
    { loc: `${SITE}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${SITE}/kategori.html`, changefreq: 'daily', priority: '0.9' },
    { loc: `${SITE}/rehberler`, changefreq: 'weekly', priority: '0.9' },
    { loc: `${SITE}/hakkimizda`, changefreq: 'monthly', priority: '0.6' },
    { loc: `${SITE}/gizlilik`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${SITE}/kullanim-sartlari`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${SITE}/telif-dmca`, changefreq: 'monthly', priority: '0.5' },
    { loc: `${SITE}/iletisim`, changefreq: 'monthly', priority: '0.6' },
  ];

  for (const g of GUIDES) {
    urls.push({ loc: `${SITE}/rehber/${g.slug}`, changefreq: 'monthly', priority: '0.8' });
  }

  for (const k of categories) {
    urls.push({ loc: `${SITE}/kategori/${getCategorySlug(k.kategori_adi)}`, changefreq: 'weekly', priority: '0.8' });
  }

  for (const g of games) {
    urls.push({ loc: `${SITE}/oyun/${g.slug}`, changefreq: 'weekly', priority: '0.8' });
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${u.loc}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`).join('\n') +
    `\n</urlset>\n`
  );
}

function main() {
  const data = loadCatalog();
  const games = data.oyunlar || [];
  const categories = data.kategoriler || [];

  const indexTemplate = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const oyunTemplate = fs.readFileSync(path.join(ROOT, 'oyun.html'), 'utf8');
  const katTemplate = fs.readFileSync(path.join(ROOT, 'kategori.html'), 'utf8');
  const sayfaTemplate = fs.readFileSync(path.join(ROOT, 'sayfa.html'), 'utf8');

  const staticHeader = renderStaticHeader(categories, games.length, '');
  const staticFooter = renderStaticFooter();

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, 'oyun'), { recursive: true });
  fs.mkdirSync(path.join(DIST, 'kategori'), { recursive: true });
  fs.mkdirSync(path.join(DIST, 'rehber'), { recursive: true });

  for (const rel of ROOT_STATIC_FILES) {
    const src = path.join(ROOT, rel);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, path.join(DIST, rel));
    }
  }

  for (const dir of STATIC_DIRS) {
    const srcDir = path.join(ROOT, dir);
    if (fs.existsSync(srcDir)) {
      fs.cpSync(srcDir, path.join(DIST, dir), { recursive: true });
    }
  }

  // 1. Pre-rendered Index & Oyna Shell
  const builtIndex = buildPreRenderedIndexHtml(
    data,
    indexTemplate,
    renderStaticHeader(categories, games.length, 'index'),
    staticFooter
  );
  fs.writeFileSync(path.join(DIST, 'index.html'), builtIndex, 'utf8');
  fs.writeFileSync(path.join(DIST, 'oyun.html'), oyunTemplate, 'utf8');

  // 2. Pre-rendered 785 static /oyun/<slug>.html pages + numeric redirect map
  const idToSlug = {};
  for (const game of games) {
    const html = renderGamePageHtml(game, oyunTemplate, {
      allGames: games,
      categories,
      staticHeader,
      staticFooter,
    });
    fs.writeFileSync(path.join(DIST, 'oyun', `${game.slug}.html`), html, 'utf8');
    if (String(game.id) !== game.slug) {
      idToSlug[String(game.id)] = game.slug;
    }
  }

  // 3. Pre-rendered category pages (/kategori/<slug>.html + /kategori.html)
  fs.writeFileSync(
    path.join(DIST, 'kategori.html'),
    buildCategoryPageHtml('', games, categories, katTemplate, renderStaticHeader(categories, games.length, 'kategori'), staticFooter),
    'utf8'
  );
  for (const k of categories) {
    const slug = getCategorySlug(k.kategori_adi);
    const catHtml = buildCategoryPageHtml(
      k.kategori_adi,
      games,
      categories,
      katTemplate,
      renderStaticHeader(categories, games.length, 'kategori'),
      staticFooter
    );
    fs.writeFileSync(path.join(DIST, 'kategori', `${slug}.html`), catHtml, 'utf8');
  }

  // 4. Pre-rendered 8 editorial guides + /rehberler index
  fs.writeFileSync(
    path.join(DIST, 'rehberler.html'),
    renderGuidesIndexPage(GUIDES, categories, games.length),
    'utf8'
  );
  for (const guide of GUIDES) {
    fs.writeFileSync(
      path.join(DIST, 'rehber', `${guide.slug}.html`),
      renderGuideArticlePage(guide, GUIDES, categories, games.length),
      'utf8'
    );
  }

  // 5. Pre-rendered 5 trust/legal/contact pages + clean sayfa.html fallback
  for (const tp of STATIC_TRUST_PAGES) {
    fs.writeFileSync(
      path.join(DIST, `${tp.slug}.html`),
      renderTrustPage(tp, categories, games.length),
      'utf8'
    );
  }
  const aboutPage = STATIC_TRUST_PAGES[0];
  fs.writeFileSync(
    path.join(DIST, 'sayfa.html'),
    sayfaTemplate
      .replace('<div id="siteHeaderMount"></div>', `<div id="siteHeaderMount">${staticHeader}</div>`)
      .replace('<div id="siteFooterMount"></div>', `<div id="siteFooterMount">${staticFooter}</div>`)
      .replace('<div class="page-content editorial-article" id="pageContentBox"></div>', `<div class="page-content editorial-article" id="pageContentBox"><h1 class="mb-4" style="color: var(--primary-bright); font-weight: 800; font-size: 1.8rem;">${escapeAttr(aboutPage.title)}</h1><div>${aboutPage.bodyHtml}</div></div>`),
    'utf8'
  );

  // 6. Sitemap, _headers, & numeric ID redirect map
  const sitemapXml = buildSitemapXml(categories, games);
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST, 'sitemap.xml'), sitemapXml, 'utf8');
  fs.writeFileSync(path.join(DIST, '_headers'), HEADERS_FILE, 'utf8');

  fs.mkdirSync(path.join(ROOT, 'src'), { recursive: true });
  fs.writeFileSync(
    path.join(ROOT, 'src', 'game-redirects.js'),
    `// Auto-generated by scripts/build-cf.mjs — numeric ID -> slug redirects\nexport const GAME_ID_TO_SLUG = ${JSON.stringify(idToSlug)};\n`,
    'utf8'
  );

  console.log(
    `Built Cloudflare dist/: ${games.length} /oyun/*.html + ${categories.length} /kategori/*.html + ${GUIDES.length} /rehber/*.html + ${STATIC_TRUST_PAGES.length} trust pages + _headers.`
  );
}

main();
