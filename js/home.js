/* =====================================================================
   home.js — Yalnızca ana sayfada (index.html) çalışan kodlar
   Hero video, Karadeniz dalgaları, haber/duyuru/etkinlik kartları,
   odak alanları, kampüs galerisi ve Sayılarla KTÜ sayaçları.
   ===================================================================== */

let currentFocusIndex = 0;
let currentGalleryIndex = 0;
let statsAnimated = false;
let heroUserPaused = false;
let activeWaveCfg = null;
let waveRafId = null;
let waveResizeTimer = null;

/* ---------- HERO VİDEO ---------- */
function syncHeroButton() {
    const video = document.getElementById('heroVideo');
    const btn = document.getElementById('heroPlayPauseBtn');
    if (!video || !btn) return;
    btn.textContent = video.paused ? '▶' : 'II';
    btn.setAttribute('aria-label', video.paused ? t('playVideo') : t('pauseVideo'));
}

function initHeroVideo() {
    const video = document.getElementById('heroVideo');
    if (!video) return;
    video.muted = true;                       /* sessiz video, tarayıcılar otomatik oynatmaya izin verir */
    video.addEventListener('play', syncHeroButton);
    video.addEventListener('pause', syncHeroButton);
    const p = video.play();
    if (p && p.catch) p.catch(syncHeroButton); /* düşük güç modu vb. engellerse ▶ düğmesi görünür */
    syncHeroButton();
}

function toggleHeroPlayback() {
    const video = document.getElementById('heroVideo');
    if (!video) return;
    if (video.paused) {
        heroUserPaused = false;
        video.play();
    } else {
        heroUserPaused = true;
        video.pause();
    }
}

/* Hero ekranın dışında kaldığında videoyu durdur (pil ve performans) */
function syncHeroVideoWithScroll() {
    const video = document.getElementById('heroVideo');
    if (!video || heroUserPaused) return;
    const covered = window.scrollY > window.innerHeight * 1.1;
    if (covered && !video.paused) video.pause();
    else if (!covered && video.paused) video.play().catch(() => {});
}

/* ---------- KARADENİZ DALGALARI (scroll'a bağlı) ---------- */
/* Masaüstü: daha yüksek, kısa dalga boylu, daha hızlı. Mobil: daha sade. */
const WAVE_CFG = {
    desktop: {
        h: 200, extra: 48, bobScale: 1.8, speedBoost: 1.6,
        layers: [
            { id: 'waveBack',  base: 66,  amp: 24, len: 760, dir: -1, speed: 0.35, flip: false, bob: 6, bobFreq: 0.015, phase: 0,           fill: 'rgba(46, 134, 196, 0.55)', stroke: 'rgba(255, 255, 255, 0.40)' },
            { id: 'waveMid',   base: 104, amp: 26, len: 560, dir:  1, speed: 0.55, flip: true,  bob: 8, bobFreq: 0.02,  phase: Math.PI / 2, fill: 'rgba(0, 59, 100, 0.80)',   stroke: 'rgba(255, 255, 255, 0.45)' },
            { id: 'waveFront', base: 144, amp: 22, len: 420, dir: -1, speed: 0.85, flip: false, bob: 5, bobFreq: 0.025, phase: 1.1,         fill: '#003B64',                  stroke: 'rgba(255, 255, 255, 0.28)' }
        ]
    },
    mobile: {
        h: 130, extra: 48, bobScale: 1, speedBoost: 1,
        layers: [
            { id: 'waveBack',  base: 46, amp: 12, len: 320, dir: -1, speed: 0.35, flip: false, bob: 6, bobFreq: 0.015, phase: 0,           fill: 'rgba(46, 134, 196, 0.50)', stroke: 'rgba(255, 255, 255, 0.30)' },
            { id: 'waveMid',   base: 70, amp: 13, len: 250, dir:  1, speed: 0.55, flip: true,  bob: 8, bobFreq: 0.02,  phase: Math.PI / 2, fill: 'rgba(0, 59, 100, 0.75)',   stroke: 'rgba(255, 255, 255, 0.32)' },
            { id: 'waveFront', base: 96, amp: 11, len: 200, dir: -1, speed: 0.85, flip: false, bob: 5, bobFreq: 0.025, phase: 1.1,         fill: '#003B64',                  stroke: 'rgba(255, 255, 255, 0.22)' }
        ]
    }
};

/* Dalgaları ekran genişliğine göre (PC / mobil) üret */
function buildWaves() {
    const cfg = window.matchMedia('(min-width: 1024px)').matches ? WAVE_CFG.desktop : WAVE_CFG.mobile;
    activeWaveCfg = cfg;
    const root = document.documentElement;
    root.style.setProperty('--wave-h', cfg.h + 'px');
    root.style.setProperty('--wave-extra', cfg.extra + 'px');
    const vw = root.clientWidth || window.innerWidth;
    const H = cfg.h + cfg.extra;
    cfg.layers.forEach(l => {
        const svg = document.getElementById(l.id);
        if (!svg) return;
        const n = Math.ceil(vw / l.len) + 2;          /* ekrandan en az 2 periyot fazla */
        const W = n * l.len;
        const c = l.amp * 3.464 * (l.flip ? -1 : 1);  /* bezier kontrol ofseti → gerçek tepe ≈ ±amp */
        let d = `M0,${l.base}`;
        for (let i = 0; i < n; i++) {
            const x = i * l.len;
            d += ` C${(x + l.len / 3).toFixed(1)},${(l.base - c).toFixed(1)} ${(x + 2 * l.len / 3).toFixed(1)},${(l.base + c).toFixed(1)} ${(x + l.len).toFixed(1)},${l.base}`;
        }
        svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
        svg.style.width = W + 'px';
        svg.style.height = H + 'px';
        svg.style.left = (-l.len) + 'px';
        const fillEl = svg.querySelector('.w-fill');
        const lineEl = svg.querySelector('.w-line');
        fillEl.setAttribute('d', `${d} L${W},${H} L0,${H} Z`);
        fillEl.setAttribute('fill', l.fill);
        lineEl.setAttribute('d', d);
        lineEl.setAttribute('stroke', l.stroke);
    });
    updateWaves();
}

/* Scroll miktarına göre katmanları kaydır (common.js her scroll'da çağırır) */
function updateWaves() {
    if (waveRafId) return;
    waveRafId = requestAnimationFrame(() => {
        const s = window.scrollY;
        const cfg = activeWaveCfg;
        if (cfg) {
            cfg.layers.forEach(l => {
                const svg = document.getElementById(l.id);
                if (!svg) return;
                const x = l.dir * ((s * l.speed * cfg.speedBoost) % l.len);
                const y = Math.sin(s * l.bobFreq + l.phase) * l.bob * cfg.bobScale;
                svg.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
            });
        }
        syncHeroVideoWithScroll();
        waveRafId = null;
    });
}

window.addEventListener('resize', () => {
    clearTimeout(waveResizeTimer);
    waveResizeTimer = setTimeout(buildWaves, 120);
});

/* ---------- HABERLER, DUYURULAR, ETKİNLİKLER (3 BAĞIMSIZ BÖLÜM) ---------- */
function renderNews() {
    document.getElementById('newsGrid').innerHTML = NEWS_DATA.haberler.map((item, idx) => `
        <article onclick="openContentDetail('haberler', ${idx})" onkeydown="cardKey(event, 'haberler', ${idx})" tabindex="0" role="button" class="card-zoom bg-white border border-slate-200 hover:border-ktu-navy flex flex-col rounded-[2px] overflow-hidden cursor-pointer">
            <div class="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img src="${item.img}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover">
                <span class="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-[2px] ${UNIT_CLASS[item.tone].bg}">${item.tag}</span>
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <div class="text-[11px] font-bold text-slate-500">${item.date}</div>
                <h3 class="mt-1.5 font-display font-extrabold text-base text-ktu-navy leading-snug">${item.title}</h3>
                <p class="mt-2 text-xs text-slate-600 leading-relaxed flex-1">${item.summary}</p>
                <div class="mt-4 pt-3 border-t border-slate-100 text-left text-[11px] font-extrabold uppercase tracking-wider text-ktu-admin">${t('readMore')}</div>
            </div>
        </article>
    `).join('');
}

function renderAnnouncements() {
    document.getElementById('announcementsGrid').innerHTML = NEWS_DATA.duyurular.map((item, idx) => `
        <article onclick="openContentDetail('duyurular', ${idx})" onkeydown="cardKey(event, 'duyurular', ${idx})" tabindex="0" role="button" class="card-zoom card-zoom-wide bg-white border border-slate-200 border-l-4 ${UNIT_CLASS[item.tone].borderL} p-5 cursor-pointer rounded-[2px] flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                    <span class="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-[2px] ${UNIT_CLASS[item.tone].bg}">${item.unitCode} • ${item.tag}</span>
                    <span class="text-[11px] font-bold text-slate-500">${item.date}</span>
                </div>
                <h3 class="font-display font-extrabold text-base text-ktu-navy leading-snug">${item.title}</h3>
                <p class="mt-1.5 text-xs text-slate-600 leading-relaxed">${item.summary}</p>
            </div>
            <div class="mt-3 pt-2.5 border-t border-slate-100 text-[11px] font-extrabold uppercase tracking-wider text-ktu-admin">${t('noticeDetail')}</div>
        </article>
    `).join('');
}

function renderEvents() {
    document.getElementById('eventsGrid').innerHTML = NEWS_DATA.etkinlikler.map((item, idx) => `
        <article onclick="openContentDetail('etkinlikler', ${idx})" onkeydown="cardKey(event, 'etkinlikler', ${idx})" tabindex="0" role="button" class="card-zoom card-zoom-wide bg-white border border-slate-200 hover:border-ktu-navy p-5 cursor-pointer rounded-[2px] flex items-start gap-4">
            <div class="w-16 shrink-0 text-center text-white py-2.5 px-2 rounded-[2px] ${UNIT_CLASS[item.tone].bg}">
                <div class="font-display font-black text-2xl leading-none">${item.day}</div>
                <div class="text-[10px] font-extrabold uppercase tracking-widest mt-1">${item.month}</div>
            </div>
            <div class="flex-1 min-w-0">
                <div class="flex flex-wrap items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider">
                    <span class="px-2 py-0.5 bg-slate-100 text-ktu-navy border border-slate-200 rounded-[2px]">${item.unitCode}</span>
                    <span class="text-slate-500">${item.time} • ${item.venue}</span>
                </div>
                <h3 class="mt-2 font-display font-extrabold text-base text-ktu-navy leading-snug">${item.title}</h3>
                <p class="mt-1 text-xs text-slate-600 leading-relaxed">${item.summary}</p>
            </div>
        </article>
    `).join('');
}

/* ---------- ODAK ALANLARI ---------- */
function switchFocusTab(index) {
    currentFocusIndex = index;
    document.querySelectorAll('.focus-tab-btn').forEach(btn => {
        const active = Number(btn.dataset.focusTab) === index;
        btn.className = active
            ? 'focus-tab-btn px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider bg-ktu-navy text-white border border-ktu-navy rounded-[2px] transition-colors cursor-pointer'
            : 'focus-tab-btn px-4 py-2.5 text-xs font-extrabold uppercase tracking-wider bg-white text-ktu-navy border border-slate-300 hover:border-ktu-navy rounded-[2px] transition-colors cursor-pointer';
    });
    renderFocus();
}

function renderFocus() {
    const item = FOCUS_DATA[currentFocusIndex];
    document.getElementById('focusDisplay').innerHTML = `
        <div class="lg:col-span-6 relative min-h-[280px] bg-slate-100">
            <img src="${item.img}" alt="${item.title}" loading="lazy" class="w-full h-full object-cover">
        </div>
        <div class="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-center">
            <span class="inline-block w-fit px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-[2px] ${UNIT_CLASS[item.tone].bg}">${item.badge}</span>
            <h3 class="mt-3 font-display font-black text-2xl text-ktu-navy leading-tight">${item.title}</h3>
            <p class="mt-3 text-sm text-slate-600 leading-relaxed">${item.desc}</p>
            <div class="mt-6 flex flex-wrap gap-2">
                ${item.metrics.map(m => `<span class="px-3 py-1.5 bg-slate-100 border border-slate-200 text-ktu-navy text-[11px] font-bold rounded-[2px]">${m}</span>`).join('')}
            </div>
        </div>
    `;
}


/* ---------- FAKÜLTELER VİTRİNİ (12 RESMİ KTÜ FAKÜLTESİ) ---------- */
function renderFaculties() {
    const grid = document.getElementById('facultiesGrid');
    if (!grid) return;
    grid.innerHTML = FACULTIES_DATA.map((f, idx) => `
        <article onclick="openFacultyDetail(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openFacultyDetail(${idx});}" tabindex="0" role="button" class="faculty-card card-zoom">
            <div>
                <div class="flex items-center justify-between gap-2">
                    <span class="px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white bg-ktu-faculty rounded-[2px]">${f.code}</span>
                    <span class="text-[10px] font-bold text-slate-500">${f.campus}</span>
                </div>
                <h3 class="mt-3 font-display font-extrabold text-sm sm:text-base text-ktu-navy leading-snug">${f.name}</h3>
                <p class="mt-1.5 text-xs text-slate-600 leading-relaxed">${f.summary}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider">
                <span class="text-slate-500">${f.departments.length} ${t('deptsCount')}</span>
                <span class="text-ktu-admin">${t('detailAndWeb')}</span>
            </div>
        </article>
    `).join('');
}

/* ---------- KAMPÜS GALERİ SLİDER'I ---------- */
function stepGallery(dir) {
    currentGalleryIndex = (currentGalleryIndex + dir + GALLERY_DATA.length) % GALLERY_DATA.length;
    renderGallery();
}

function renderGallery() {
    const item = GALLERY_DATA[currentGalleryIndex];
    const mediaHtml = item.type === 'video'
        ? `<video src="${item.src}" class="w-full h-[360px] sm:h-[440px] object-cover" autoplay muted loop playsinline></video>`
        : `<img src="${item.src}" alt="${item.title}" class="w-full h-[360px] sm:h-[440px] object-cover">`;

    document.getElementById('galleryStage').innerHTML = `
        ${mediaHtml}
        <div class="absolute inset-x-0 bottom-0 bg-linear-to-t from-ktu-night/95 via-ktu-night/60 to-transparent p-6 sm:p-8 text-white">
            <div class="flex flex-wrap items-center gap-2 mb-1">
                ${item.location ? `<span class="gallery-loc-pill">${item.location}</span>` : ''}
                <span class="text-[10px] font-extrabold uppercase tracking-[0.2em] text-ktu-gold">${t('slide')} ${currentGalleryIndex + 1} / ${GALLERY_DATA.length}</span>
            </div>
            <h3 class="mt-1 font-display font-black text-xl sm:text-2xl">${item.title}</h3>
            <p class="mt-1 text-xs sm:text-sm text-slate-200 max-w-2xl">${item.desc}</p>
        </div>
    `;

    document.getElementById('galleryThumbs').innerHTML = GALLERY_DATA.map((g, idx) => `
        <button type="button" onclick="currentGalleryIndex=${idx}; renderGallery();" class="text-left p-2.5 border rounded-[2px] transition-all cursor-pointer ${idx === currentGalleryIndex ? 'bg-ktu-navy text-white border-ktu-navy' : 'bg-white text-ktu-navy border-slate-200 hover:border-ktu-navy'}">
            <img src="${g.src}" alt="${g.title}" loading="lazy" class="gallery-thumb-img">
            <div class="text-[10px] font-extrabold uppercase opacity-70">0${idx + 1}</div>
            <div class="text-xs font-bold truncate mt-0.5">${g.title}</div>
        </button>
    `).join('');
}

/* ---------- SAYILARLA KTÜ SAYAÇ ANİMASYONU ---------- */
function initStatsCounter() {
    const section = document.getElementById('sayilarla-ktu');
    if (!section || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                document.querySelectorAll('.stat-counter').forEach(el => {
                    const target = Number(el.dataset.target || 0);
                    const start = performance.now();
                    function step(now) {
                        const p = Math.min((now - start) / 1100, 1);
                        const eased = 1 - Math.pow(1 - p, 3);
                        el.textContent = Math.floor(target * eased).toLocaleString('tr-TR');
                        if (p < 1) requestAnimationFrame(step);
                        else el.textContent = target.toLocaleString('tr-TR');
                    }
                    requestAnimationFrame(step);
                });
                observer.disconnect();
            }
        });
    }, { threshold: 0.2 });
    observer.observe(section);
}

/* ---------- BAŞLATMA ---------- */
document.addEventListener('DOMContentLoaded', () => {
    renderNews();
    renderAnnouncements();
    renderEvents();
    renderFocus();
    renderFaculties();
    renderGallery();
    initStatsCounter();
    initHeroVideo();
    buildWaves();
});
