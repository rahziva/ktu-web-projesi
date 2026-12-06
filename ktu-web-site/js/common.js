/* =====================================================================
   common.js — Tüm sayfalarda ortak çalışan kodlar
   Sol üst hızlı menü (aria-expanded uyumlu), scroll etkileri, büyük menü,
   modallar (arama / başvuru / zengin fakülte & içerik detayı), dil menüsü,
   gerçek KTÜ kısayolları ve toast bildirimi.
   ===================================================================== */

const IS_HOME = document.body.dataset.page === 'home';

let orbitalUserPinned = false;
let toastTimer = null;

/* Türkçe karakterlere duyarsız arama: "Iktisat", "iktisat" ve "İktisat" aynı sonucu verir */
function fold(text) {
    return String(text)
        .toLocaleLowerCase('tr-TR')
        .replace(/ı/g, 'i')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');
}

/* ---------- SOL ÜST YUVARLAKTAN GENİŞLEYEN MENÜ ---------- */
function syncOrbitalAria() {
    const wrap = document.getElementById('orbitalMenuWrap');
    const btn = document.getElementById('orbitalHubBtn');
    if (wrap && btn) {
        btn.setAttribute('aria-expanded', String(wrap.classList.contains('is-open')));
    }
}

function toggleOrbitalMenu() {
    const wrap = document.getElementById('orbitalMenuWrap');
    const willOpen = !wrap.classList.contains('is-open');
    wrap.classList.toggle('is-open', willOpen);
    orbitalUserPinned = willOpen;
    syncOrbitalAria();
}

/* ---------- SCROLL ETKİLERİ (HEADER + YAN MENÜ + ANA SAYFADA DALGALAR) ---------- */
function updateScrollEffects() {
    const y = window.scrollY;
    const header = document.getElementById('mainHeader');
    const orbital = document.getElementById('orbitalMenuWrap');

    const isScrolled = y > 36 || !IS_HOME;
    header.classList.toggle('scrolled', isScrolled);
    orbital.classList.toggle('compact-top', isScrolled);

    if (!orbitalUserPinned && (y > 140 || !IS_HOME)) {
        orbital.classList.remove('is-open');
        syncOrbitalAria();
    }

    if (typeof updateWaves === 'function') updateWaves();
}

/* ---------- ÇEKMECE & MODAL KONTROLLERİ ---------- */
function toggleFullMenuDrawer(open) {
    document.getElementById('fullMenuBackdrop').classList.toggle('hidden', !open);
    document.getElementById('fullMenuDrawer').classList.toggle('-translate-x-full', !open);
    if (!open) closeMegaFlyout();
}

function toggleSearchModal(open) {
    document.getElementById('searchModal').classList.toggle('hidden', !open);
    if (open) {
        const inp = document.getElementById('globalSearchInput');
        inp.value = '';
        searchActiveCat = 'all';
        runGlobalSearch();
        setTimeout(() => inp.focus(), 50);
    }
}

function navigateTo(page) {
    const map = { programs: 'programlar.html', history: 'tarihce.html', contact: 'iletisim.html', home: 'index.html' };
    window.location.href = map[page] || 'index.html';
}

function toggleApplyModal(open) {
    document.getElementById('applyModal').classList.toggle('hidden', !open);
}

function toggleDetailModal(open) {
    document.getElementById('detailModal').classList.toggle('hidden', !open);
}

/* Klavye kısayolları: Ctrl+K / Cmd+K ile arama aç, Esc ile tüm modal/çekmeceleri kapat */
document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        toggleFullMenuDrawer(false);
        toggleSearchModal(true);
        return;
    }
    if (e.key !== 'Escape') return;
    toggleDetailModal(false);
    toggleSearchModal(false);
    toggleApplyModal(false);
    toggleFullMenuDrawer(false);
    closeLangMenu();
});

/* ---------- DETAY MODALI (haber / duyuru / etkinlik / program / fakülte) ---------- */
function setDetailHeader(tone, badgeText) {
    const header = document.getElementById('detailModalHeader');
    header.className = 'p-4 text-white flex items-center justify-between ' + UNIT_CLASS[tone || 'navy'].bg;
    document.getElementById('detailModalBadge').textContent = badgeText;
}

function cardKey(e, type, idx) {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openContentDetail(type, idx);
    }
}

function openContentDetail(type, idx) {
    const item = NEWS_DATA[type][idx];
    const dateLine = item.date || (item.day + ' ' + item.month + ' • ' + item.time);
    setDetailHeader(item.tone, item.tag || item.unitCode || 'KTÜ');
    const bodyEl = document.getElementById('detailModalBody');
    bodyEl.innerHTML = `
        <div class="text-xs font-bold text-slate-500 mb-2">${dateLine}</div>
        <h3 class="font-display font-black detail-news-title text-ktu-navy">${item.title}</h3>
        ${item.venue ? `<div class="mt-2 text-xs font-extrabold text-ktu-admin">${item.venue}</div>` : ''}
        ${item.img ? `<img src="${item.img}" alt="${item.title}" class="detail-news-img">` : ''}
        <p class="detail-news-lead">${item.summary}</p>
        <p class="detail-news-text">${item.body}</p>
    `;
    bodyEl.scrollTop = 0;
    toggleDetailModal(true);
}

function openProgramDetail(idx) {
    const p = PROGRAMS_DATA[idx];
    const fac = FACULTIES_DATA.find(f => f.code === p.code);
    setDetailHeader(p.tone, `${p.code} • ${p.group}`);
    const bodyEl = document.getElementById('detailModalBody');
    bodyEl.innerHTML = `
        <h3 class="font-display font-black text-2xl text-ktu-navy">${p.name}</h3>
        <p class="mt-1 text-sm font-bold text-slate-600">${p.faculty}</p>
        <div class="grid grid-cols-3 gap-3 my-5 text-center">
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-[2px]"><div class="text-[10px] font-bold text-slate-500">${t('degree')}</div><div class="text-xs font-extrabold text-ktu-navy mt-1">${p.degree}</div></div>
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-[2px]"><div class="text-[10px] font-bold text-slate-500">${t('scoreType')}</div><div class="text-xs font-extrabold text-ktu-navy mt-1">${p.score}</div></div>
            <div class="p-3 bg-slate-50 border border-slate-200 rounded-[2px]"><div class="text-[10px] font-bold text-slate-500">${t('langOfEdu')}</div><div class="text-xs font-extrabold text-ktu-navy mt-1">${p.lang}</div></div>
        </div>
        <p class="text-xs text-slate-600 leading-relaxed">
            ${t('progDesc', { faculty: p.faculty, name: p.name })}
        </p>
        ${fac ? `<div class="mt-6"><a href="${fac.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 py-2.5 bg-ktu-navy hover:bg-ktu-admin text-white text-xs font-extrabold uppercase tracking-wider rounded-[2px] transition-colors">${t('facWebsite', { name: fac.name })}</a></div>` : ''}
    `;
    bodyEl.scrollTop = 0;
    toggleDetailModal(true);
}

function openFacultyDetail(idx) {
    const f = FACULTIES_DATA[idx];
    setDetailHeader('faculty', `${f.code} • ${t('facultyBadge')}`);
    const related = PROGRAMS_DATA.filter(p => p.code === f.code);
    const deptsHtml = (f.departments && f.departments.length)
        ? `<div class="mt-4">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">${t('deptsTitle', { count: f.departments.length })}</div>
            <div class="flex flex-wrap gap-2">${f.departments.map(d => `<span class="px-2.5 py-1 bg-slate-100 border border-slate-200 text-ktu-navy text-[11px] font-bold rounded-[2px]">${d}</span>`).join('')}</div>
           </div>`
        : '';
    const highlightsHtml = (f.highlights && f.highlights.length)
        ? `<div class="mt-4">
            <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">${t('highlightsTitle')}</div>
            <ul class="faculty-highlights-list">${f.highlights.map(h => `<li><span class="faculty-dot" aria-hidden="true"></span><span>${h}</span></li>`).join('')}</ul>
           </div>`
        : '';
    const filterUrl = `programlar.html?faculty=${encodeURIComponent(f.code)}`;
    const bodyEl = document.getElementById('detailModalBody');
    bodyEl.innerHTML = `
        <div class="text-xs font-bold text-ktu-admin mb-1">${f.campus}</div>
        <h3 class="font-display font-black text-2xl text-ktu-navy leading-tight">${f.name}</h3>
        <div class="faculty-meta-grid">
            <div class="faculty-meta-box">
                <div class="text-[10px] font-bold text-slate-500 uppercase">${t('unitCode')}</div>
                <div class="text-xs font-extrabold text-ktu-navy mt-0.5">${f.code}</div>
            </div>
            <div class="faculty-meta-box">
                <div class="text-[10px] font-bold text-slate-500 uppercase">${t('duration')}</div>
                <div class="text-xs font-extrabold text-ktu-navy mt-0.5">${f.duration}</div>
            </div>
            <div class="faculty-meta-box">
                <div class="text-[10px] font-bold text-slate-500 uppercase">${t('accreditation')}</div>
                <div class="text-xs font-extrabold text-ktu-navy mt-0.5">${f.accreditation}</div>
            </div>
        </div>
        <p class="mt-4 text-sm font-semibold text-slate-800 leading-relaxed">${f.summary}</p>
        <p class="mt-2 text-xs text-slate-600 leading-relaxed">${f.desc}</p>
        ${highlightsHtml}
        ${deptsHtml}
        <div class="mt-6 pt-3 border-t border-slate-200 flex flex-wrap gap-2">
            <a href="${f.url}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center px-4 py-3 bg-ktu-navy hover:bg-ktu-admin text-white text-xs font-extrabold uppercase tracking-wider rounded-[2px] transition-colors">${t('goFacWeb')}</a>
            <a href="${filterUrl}" class="inline-flex items-center px-4 py-3 bg-white border border-slate-300 hover:border-ktu-navy text-ktu-navy text-xs font-extrabold uppercase tracking-wider rounded-[2px] transition-colors">${t('filterProgs', { count: related.length })}</a>
        </div>
    `;
    bodyEl.scrollTop = 0;
    toggleDetailModal(true);
}

/* ---------- GELİŞMİŞ AKILLI SİTE İÇİ ARAMA MOTORU ---------- */
let SEARCH_INDEX = null;
let searchActiveCat = 'all';
let searchSelectedIdx = 0;
let currentSearchMatches = [];

const SEARCH_CATS = [
    { id: 'all',      label: 'Tümü' },
    { id: 'menu',     label: 'Üniversite Menüsü' },
    { id: 'akademik', label: 'Akademik & Program' },
    { id: 'servis',   label: 'Dijital Servisler' },
    { id: 'guncel',   label: 'Güncel' },
    { id: 'sayfa',    label: 'Sayfa & SSS' }
];

const POPULAR_SEARCHES = [
    'BYS', 'YBS', 'Mühendislik', 'Farabi Hastanesi', 'Merkez Kütüphane',
    'Akademik Takvim', 'Erasmus+', 'UYGAR', 'Harita', 'EBYS'
];

/* Kısaltma ve eş anlamlı kelime haritası */
const SEARCH_SYNONYMS = {
    ybs: ['yonetim bilisim sistemleri', 'management information systems', 'iibf'],
    mis: ['management information systems', 'yonetim bilisim sistemleri', 'ybs'],
    iibf: ['iktisadi ve idari bilimler'],
    bys: ['bilgi yonetim sistemi', 'obs', 'ogrenci girisi', 'not', 'transkript'],
    obs: ['bys', 'bilgi yonetim sistemi', 'ogrenci girisi'],
    ebys: ['elektronik belge yonetim'],
    uzem: ['uzaktan egitim', 'uek', 'online ders'],
    mail: ['webmail', 'e-posta', 'eposta'],
    eposta: ['webmail', 'e-posta', 'mail'],
    yemek: ['yemekhane', 'sks', 'saglik kultur'],
    yurt: ['barinma', 'sks', 'saglik kultur'],
    burs: ['ylsy', 'sks', 'destek'],
    kulup: ['ogrenci kulupleri', 'kulup yonetim'],
    hastane: ['farabi', 'dis hekimligi'],
    randevu: ['farabi', 'dis hekimligi'],
    harita: ['iletisim', 'ulasim', 'adres', 'yerleske'],
    adres: ['iletisim', 'harita', 'telefon', 'ulasim'],
    telefon: ['iletisim', 'rektorluk'],
    erasmus: ['degisim', 'dis iliskiler', 'uluslararasi', 'international'],
    english: ['international', 'ingilizce', 'ydyo'],
    ingilizce: ['international', 'ydyo', 'yabanci diller'],
    kutuphane: ['kitap', 'yayin', 'dergi', 'merkez kutuphane'],
    sinav: ['takvim', 'final', 'akademik takvim'],
    myo: ['meslek yuksekokulu'],
    bm: ['bilgisayar muhendisligi'],
    eem: ['elektrik elektronik muhendisligi'],
    ceng: ['bilgisayar muhendisligi'],
    tip: ['tip fakultesi', 'farabi'],
    dis: ['dis hekimligi'],
    ecz: ['eczacilik'],
    mimar: ['mimarlik']
};

function expandQueryTokens(tokens) {
    const groups = tokens.map(t => {
        const alts = [t];
        if (SEARCH_SYNONYMS[t]) {
            SEARCH_SYNONYMS[t].forEach(s => alts.push(s));
        }
        return alts;
    });
    return groups;
}

/* 1 harflik yazım hatası toleransı (ör. "kutupane" -> "kutuphane") */
function editDistance1(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, diffs = 0;
    while (i < a.length && j < b.length) {
        if (a[i] === b[j]) { i++; j++; }
        else {
            diffs++;
            if (diffs > 1) return false;
            if (a.length > b.length) i++;
            else if (b.length > a.length) j++;
            else { i++; j++; }
        }
    }
    if (i < a.length || j < b.length) diffs++;
    return diffs <= 1;
}

function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function highlightMatch(text, rawTokens) {
    const safe = escapeHtml(text);
    if (!rawTokens || !rawTokens.length) return safe;
    const foldedText = fold(text);
    const marks = [];
    rawTokens.forEach(tok => {
        if (tok.length < 2) return;
        let pos = 0;
        while ((pos = foldedText.indexOf(tok, pos)) !== -1) {
            marks.push([pos, pos + tok.length]);
            pos += tok.length;
        }
    });
    if (!marks.length) return safe;
    marks.sort((a, b) => a[0] - b[0]);
    const merged = [marks[0]];
    for (let i = 1; i < marks.length; i++) {
        const last = merged[merged.length - 1];
        if (marks[i][0] <= last[1]) last[1] = Math.max(last[1], marks[i][1]);
        else merged.push(marks[i]);
    }
    let out = '', cur = 0;
    merged.forEach(([s, e]) => {
        out += escapeHtml(text.slice(cur, s)) + '<mark class="search-hl">' + escapeHtml(text.slice(s, e)) + '</mark>';
        cur = e;
    });
    return out + escapeHtml(text.slice(cur));
}

function openFaqDetail(idx) {
    const f = FAQ_DATA[idx];
    if (!f) return;
    setDetailHeader('navy', t('faqModalTitle'));
    const bodyEl = document.getElementById('detailModalBody');
    bodyEl.innerHTML = `
        <h3 class="font-display font-black text-xl text-ktu-navy leading-snug">${f.q}</h3>
        <p class="mt-4 text-sm text-slate-700 leading-relaxed">${f.a}</p>
        <div class="mt-6 pt-3 border-t border-slate-200">
            <a href="iletisim.html" class="inline-flex items-center px-4 py-2.5 bg-ktu-navy hover:bg-ktu-admin text-white text-xs font-extrabold uppercase tracking-wider rounded-[2px] transition-colors">${t('faqAllLink')}</a>
        </div>
    `;
    bodyEl.scrollTop = 0;
    toggleDetailModal(true);
}

function buildSearchIndex() {
    if (SEARCH_INDEX) return SEARCH_INDEX;
    const idx = [];
    const seenKeys = new Set();

    const pushItem = (item) => {
        const titleF = fold(item.title);
        const subF = fold(item.sub || '');
        const kwF = fold(item.keywords || '');
        const words = (titleF + ' ' + subF + ' ' + kwF).split(/[^a-z0-9\u0600-\u06FF]+/).filter(w => w.length >= 2);
        idx.push({ ...item, titleF, subF, kwF, words });
    };

    /* 1. Dijital Servisler (En yüksek hızlı erişim önceliği) */
    if (typeof QUICK_LINKS !== 'undefined') {
        QUICK_LINKS.forEach(q => {
            pushItem({
                cat: 'servis',
                tone: 'servis',
                badge: t('serviceBadge'),
                title: q.title,
                sub: q.sub,
                keywords: `${q.title} ${q.sub} dijital servis portal sistem giris`,
                priority: 18,
                isExternal: true,
                action: () => { toggleSearchModal(false); window.open(q.url, '_blank', 'noopener,noreferrer'); }
            });
        });
    }

    /* 2. Fakülteler */
    if (typeof FACULTIES_DATA !== 'undefined') {
        FACULTIES_DATA.forEach((f, i) => {
            pushItem({
                cat: 'akademik',
                tone: 'akademik',
                badge: t('facultyBadge'),
                title: f.name,
                sub: `${f.code} • ${f.campus}`,
                keywords: `${f.code} ${f.campus} ${(f.departments || []).join(' ')} ${f.summary || ''}`,
                priority: 16,
                isExternal: false,
                action: () => { toggleSearchModal(false); openFacultyDetail(i); }
            });
        });
    }

    /* 3. Akademik Programlar */
    if (typeof PROGRAMS_DATA !== 'undefined') {
        PROGRAMS_DATA.forEach((p, i) => {
            const abbr = p.name.includes('Yönetim Bilişim') ? 'ybs ' : (p.name.includes('Bilgisayar Mühendisliği') ? 'bm ceng ' : '');
            pushItem({
                cat: 'akademik',
                tone: 'akademik',
                badge: t('programBadge'),
                title: p.name,
                sub: `${p.faculty} • ${p.score} • ${p.degree}`,
                keywords: `${abbr}${p.code} ${p.faculty} ${p.group} ${p.score} ${p.lang} ${p.degree}`,
                priority: 15,
                isExternal: false,
                action: () => { toggleSearchModal(false); openProgramDetail(i); }
            });
        });
    }

    /* 4. Sayfalar ve Ana Bölümler */
    const staticPages = (typeof getStaticPagesForSearch === 'function') ? getStaticPagesForSearch() : [];
    staticPages.forEach(sp => {
        pushItem({
            cat: 'sayfa',
            tone: 'sayfa',
            badge: t('pageBadge'),
            title: sp.title,
            sub: sp.sub,
            keywords: sp.kw,
            priority: 14,
            isExternal: false,
            action: () => { toggleSearchModal(false); window.location.href = sp.url; }
        });
    });

    /* 5. Tüm KTÜ Mega Menü (KURUMSAL, ÖĞRENCİ, AKADEMİK, İDARİ, ARAŞTIRMA, INTERNATIONAL, HIZLI ERİŞİM) */
    if (typeof KTU_MEGA_MENU !== 'undefined') {
        KTU_MEGA_MENU.forEach(cat => {
            const catLbl = (typeof tMega === 'function') ? tMega(cat.title) : cat.title;
            if (cat.directUrl) {
                pushItem({
                    cat: 'menu',
                    tone: 'menu',
                    badge: catLbl,
                    title: t('intlSiteTitle'),
                    sub: t('intlSiteSub'),
                    keywords: 'international english ingilizce yurtdisi erasmus foreign الدولي',
                    priority: 13,
                    isExternal: true,
                    action: () => { toggleSearchModal(false); window.open(cat.directUrl, '_blank', 'noopener,noreferrer'); }
                });
                return;
            }
            (cat.groups || []).forEach(g => {
                const grpLbl = (typeof tMega === 'function') ? tMega(g.name) : g.name;
                (g.links || []).forEach(link => {
                    const dedupeKey = fold(link.label) + '|' + link.url;
                    if (seenKeys.has(dedupeKey)) return;
                    seenKeys.add(dedupeKey);
                    const lnkLbl = (typeof tMega === 'function') ? tMega(link.label) : link.label;
                    const isExt = link.url.startsWith('http');
                    pushItem({
                        cat: 'menu',
                        tone: 'menu',
                        badge: catLbl,
                        title: lnkLbl,
                        sub: `${catLbl} › ${grpLbl}`,
                        keywords: `${catLbl} ${grpLbl} ${lnkLbl} ${cat.title} ${g.name} ${link.label}`,
                        priority: 10,
                        isExternal: isExt,
                        action: () => {
                            toggleSearchModal(false);
                            if (isExt) window.open(link.url, '_blank', 'noopener,noreferrer');
                            else window.location.href = link.url;
                        }
                    });
                });
            });
        });
    }

    /* 6. Haberler, Duyurular, Etkinlikler */
    if (typeof NEWS_DATA !== 'undefined') {
        NEWS_DATA.haberler.forEach((n, i) => {
            pushItem({
                cat: 'guncel',
                tone: 'guncel',
                badge: t('newsBadge'),
                title: n.title,
                sub: `${n.tag || 'HABER'} • ${n.date}`,
                keywords: `${n.tag || ''} ${n.summary || ''} ${n.body || ''}`,
                priority: 12,
                isExternal: false,
                action: () => { toggleSearchModal(false); openContentDetail('haberler', i); }
            });
        });
        NEWS_DATA.duyurular.forEach((d, i) => {
            pushItem({
                cat: 'guncel',
                tone: 'guncel',
                badge: t('noticeBadge'),
                title: d.title,
                sub: `${d.unitCode || 'KTÜ'} • ${d.date}`,
                keywords: `${d.unitCode || ''} ${d.summary || ''} ${d.body || ''}`,
                priority: 12,
                isExternal: false,
                action: () => { toggleSearchModal(false); openContentDetail('duyurular', i); }
            });
        });
        NEWS_DATA.etkinlikler.forEach((ev, i) => {
            pushItem({
                cat: 'guncel',
                tone: 'guncel',
                badge: t('eventBadge'),
                title: ev.title,
                sub: `${ev.day} ${ev.month} • ${ev.time}${ev.venue ? ' • ' + ev.venue : ''}`,
                keywords: `${ev.venue || ''} ${ev.summary || ''} ${ev.body || ''}`,
                priority: 12,
                isExternal: false,
                action: () => { toggleSearchModal(false); openContentDetail('etkinlikler', i); }
            });
        });
    }

    /* 7. Sıkça Sorulan Sorular (SSS) */
    if (typeof FAQ_DATA !== 'undefined') {
        FAQ_DATA.forEach((f, i) => {
            pushItem({
                cat: 'sayfa',
                tone: 'sayfa',
                badge: t('faqBadge'),
                title: f.q,
                sub: f.a.slice(0, 95) + (f.a.length > 95 ? '…' : ''),
                keywords: `sss soru cevap ${f.a}`,
                priority: 11,
                isExternal: false,
                action: () => { toggleSearchModal(false); openFaqDetail(i); }
            });
        });
    }

    SEARCH_INDEX = idx;
    return SEARCH_INDEX;
}

function getRecentSearches() {
    try {
        const raw = sessionStorage.getItem('ktu_recent_searches');
        return raw ? JSON.parse(raw) : [];
    } catch (_) { return []; }
}

function saveRecentSearch(term) {
    const clean = term.trim();
    if (clean.length < 2) return;
    try {
        const prev = getRecentSearches().filter(x => fold(x) !== fold(clean));
        prev.unshift(clean);
        sessionStorage.setItem('ktu_recent_searches', JSON.stringify(prev.slice(0, 5)));
    } catch (_) {}
}

function quickSearchTerm(term) {
    const inp = document.getElementById('globalSearchInput');
    if (!inp) return;
    inp.value = term;
    searchActiveCat = 'all';
    runGlobalSearch();
    inp.focus();
}

function clearGlobalSearch() {
    const inp = document.getElementById('globalSearchInput');
    if (!inp) return;
    inp.value = '';
    searchActiveCat = 'all';
    runGlobalSearch();
    inp.focus();
}

function setSearchCat(catId) {
    searchActiveCat = catId;
    searchSelectedIdx = 0;
    runGlobalSearch();
}

function scoreSearchItem(item, fullQ, tokenGroups, fuzzy) {
    let score = 0;
    const hay = item.titleF + ' ' + item.subF + ' ' + item.kwF;

    /* Her arama kelimesi (veya eş anlamlısı) eşleşmeli */
    for (const alts of tokenGroups) {
        let matchedAlt = false;
        for (const alt of alts) {
            if (item.titleF.includes(alt)) {
                score += (item.titleF === alt) ? 110 : (item.titleF.startsWith(alt) ? 75 : 42);
                matchedAlt = true;
                break;
            }
            if (item.subF.includes(alt)) {
                score += 26;
                matchedAlt = true;
                break;
            }
            if (item.kwF.includes(alt)) {
                score += 18;
                matchedAlt = true;
                break;
            }
            if (fuzzy && alt.length >= 4 && item.words.some(w => editDistance1(alt, w))) {
                score += 12;
                matchedAlt = true;
                break;
            }
        }
        if (!matchedAlt) return 0;
    }

    if (item.titleF === fullQ) score += 120;
    else if (item.titleF.startsWith(fullQ)) score += 60;
    else if (hay.includes(fullQ)) score += 25;

    return score + (item.priority || 0);
}

function handleSearchKeydown(e) {
    if (!currentSearchMatches.length) return;
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        searchSelectedIdx = (searchSelectedIdx + 1) % currentSearchMatches.length;
        updateSearchSelection();
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        searchSelectedIdx = (searchSelectedIdx - 1 + currentSearchMatches.length) % currentSearchMatches.length;
        updateSearchSelection();
    } else if (e.key === 'Enter') {
        e.preventDefault();
        const item = currentSearchMatches[searchSelectedIdx];
        if (item) {
            const inp = document.getElementById('globalSearchInput');
            if (inp && inp.value.trim()) saveRecentSearch(inp.value.trim());
            item.action();
        }
    }
}

function updateSearchSelection() {
    document.querySelectorAll('#globalSearchResults .search-res-item').forEach((el, i) => {
        el.classList.toggle('is-selected', i === searchSelectedIdx);
        if (i === searchSelectedIdx) el.scrollIntoView({ block: 'nearest' });
    });
}

function runGlobalSearch() {
    const inp = document.getElementById('globalSearchInput');
    const clearBtn = document.getElementById('globalSearchClear');
    const tabsEl = document.getElementById('globalSearchTabs');
    const metaEl = document.getElementById('globalSearchMeta');
    const box = document.getElementById('globalSearchResults');
    if (!inp || !box) return;

    const raw = inp.value.trim();
    const q = fold(raw);
    if (clearBtn) clearBtn.classList.toggle('hidden', !raw);

    const index = buildSearchIndex();

    if (!q) {
        currentSearchMatches = [];
        searchSelectedIdx = 0;
        if (tabsEl) tabsEl.innerHTML = '';
        if (metaEl) metaEl.classList.add('hidden');

        const recents = getRecentSearches();
        const recentHtml = recents.length ? `
            <div class="mb-3">
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">${t('recentSearches')}</div>
                <div class="flex flex-wrap gap-1.5">
                    ${recents.map(r => `<button type="button" onclick="quickSearchTerm('${escapeHtml(r).replace(/'/g, "\\'")}')" class="search-chip">${escapeHtml(r)}</button>`).join('')}
                </div>
            </div>` : '';

        box.innerHTML = `
            <div class="p-2">
                ${recentHtml}
                <div class="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-2">${t('popularSearches')}</div>
                <div class="flex flex-wrap gap-1.5">
                    ${(typeof getPopularSearches === 'function' ? getPopularSearches() : POPULAR_SEARCHES).map(t => `<button type="button" onclick="quickSearchTerm('${t}')" class="search-chip">${t}</button>`).join('')}
                </div>
                <p class="mt-3 text-[11px] text-slate-500 font-semibold">
                    ${t('searchIndexNote', { count: index.length })}
                </p>
            </div>
        `;
        return;
    }

    const tokens = q.split(/\s+/).filter(Boolean);
    const tokenGroups = expandQueryTokens(tokens);

    let scored = [];
    index.forEach(item => {
        const s = scoreSearchItem(item, q, tokenGroups, false);
        if (s > 0) scored.push({ item, score: s });
    });

    let usedFuzzy = false;
    if (!scored.length && q.length >= 4) {
        usedFuzzy = true;
        index.forEach(item => {
            const s = scoreSearchItem(item, q, tokenGroups, true);
            if (s > 0) scored.push({ item, score: s });
        });
    }

    scored.sort((a, b) => b.score - a.score);

    /* Kategori sayıları */
    const counts = { all: scored.length };
    SEARCH_CATS.forEach(c => { if (c.id !== 'all') counts[c.id] = 0; });
    scored.forEach(x => { if (counts[x.item.cat] !== undefined) counts[x.item.cat]++; });

    if (searchActiveCat !== 'all' && !counts[searchActiveCat]) {
        searchActiveCat = 'all';
    }

    const catKeyMap = { all: 'catAll', menu: 'catMenu', akademik: 'catAkademik', servis: 'catServis', guncel: 'catGuncel', sayfa: 'catSayfa' };
    if (tabsEl) {
        tabsEl.innerHTML = SEARCH_CATS.filter(c => c.id === 'all' || counts[c.id] > 0).map(c => `
            <button type="button" onclick="setSearchCat('${c.id}')" class="search-tab-btn ${searchActiveCat === c.id ? 'is-active' : ''}">
                <span>${t(catKeyMap[c.id] || 'catAll')}</span>
                <span class="search-tab-count">${counts[c.id]}</span>
            </button>
        `).join('');
    }

    const filtered = (searchActiveCat === 'all' ? scored : scored.filter(x => x.item.cat === searchActiveCat)).slice(0, 20);
    currentSearchMatches = filtered.map(x => x.item);
    searchSelectedIdx = 0;

    if (metaEl) {
        metaEl.classList.remove('hidden');
        const totalInView = searchActiveCat === 'all' ? scored.length : counts[searchActiveCat];
        metaEl.innerHTML = `
            <span>${t('resultsFound', { count: totalInView, fuzzy: usedFuzzy ? t('fuzzyTag') : '' })}</span>
            <span>${totalInView > 20 ? t('top20Note') : ''}</span>
        `;
    }

    if (!currentSearchMatches.length) {
        box.innerHTML = `
            <div class="p-4 bg-white border border-slate-200 rounded-[2px] text-center">
                <div class="text-xs font-extrabold text-ktu-navy">${t('noResultsTitle', { q: escapeHtml(raw) })}</div>
                <p class="mt-1 text-[11px] text-slate-500">${t('noResultsHint')}</p>
                <div class="mt-3 flex flex-wrap justify-center gap-1.5">
                    ${(typeof getPopularSearches === 'function' ? getPopularSearches() : POPULAR_SEARCHES).slice(0, 6).map(t => `<button type="button" onclick="quickSearchTerm('${t}')" class="search-chip">${t}</button>`).join('')}
                </div>
            </div>
        `;
        return;
    }

    box.innerHTML = currentSearchMatches.map((r, i) => `
        <button type="button" id="gsRes-${i}" class="search-res-item ${i === 0 ? 'is-selected' : ''}">
            <div class="min-w-0">
                <span class="search-res-badge tone-${r.tone}">${r.badge}</span>
                <div class="mt-1 text-xs font-extrabold text-ktu-navy leading-snug">${highlightMatch(r.title, tokens)}</div>
                <div class="text-[11px] text-slate-500 truncate">${highlightMatch(r.sub, tokens)}</div>
            </div>
            <span class="text-ktu-admin font-bold shrink-0">${r.isExternal ? '↗' : '→'}</span>
        </button>
    `).join('');

    currentSearchMatches.forEach((r, i) => {
        const el = document.getElementById('gsRes-' + i);
        if (!el) return;
        el.onmouseenter = () => { searchSelectedIdx = i; updateSearchSelection(); };
        el.onclick = () => {
            saveRecentSearch(raw);
            r.action();
        };
    });
}

/* ---------- DİL SEÇİMİ ---------- */
function closeLangMenu() {
    const m = document.getElementById('langMenu');
    const b = document.getElementById('langBtn');
    if (m) m.classList.add('hidden');
    if (b) b.setAttribute('aria-expanded', 'false');
}

function toggleLangMenu(e) {
    e.stopPropagation();
    const m = document.getElementById('langMenu');
    const b = document.getElementById('langBtn');
    if (!m.classList.contains('hidden')) { closeLangMenu(); return; }
    const r = b.getBoundingClientRect();
    m.style.top = (r.bottom + 6) + 'px';
    m.style.right = Math.max(8, document.documentElement.clientWidth - r.right) + 'px';
    m.classList.remove('hidden');
    b.setAttribute('aria-expanded', 'true');
}

document.addEventListener('click', e => {
    if (!e.target.closest('#langMenu, #langBtn')) closeLangMenu();
});
window.addEventListener('scroll', closeLangMenu, { passive: true });
window.addEventListener('resize', closeLangMenu);

/* ---------- KTÜ DİJİTAL SERVİS KISAYOLLARI (gerçek KTÜ portallarına bağlantılar) ---------- */
function renderQuickLinks() {
    const icon = (inner, cls) => `<svg class="${cls} shrink-0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24" aria-hidden="true">${inner}</svg>`;

    const strip = document.getElementById('quickLinksStrip');
    if (strip) {
        strip.innerHTML = QUICK_LINKS.map(q => `
            <a href="${q.url}" target="_blank" rel="noopener noreferrer" class="quick-tile glass-navy text-left p-2.5 sm:p-4 sm:min-h-[128px] rounded-[2px] flex flex-row items-center gap-2 sm:flex-col sm:items-start sm:justify-between sm:gap-3 text-white">
                ${icon(q.icon, 'w-5 h-5 sm:w-7 sm:h-7')}
                <div>
                    <div class="text-[12px] sm:text-sm font-extrabold leading-tight">${q.title}</div>
                    <div class="mt-0.5 sm:mt-1 text-[9px] sm:text-[11px] leading-tight sm:leading-snug text-slate-300">${q.sub}</div>
                </div>
            </a>
        `).join('');
    }

    const drawer = document.getElementById('drawerQuickLinks');
    if (drawer) {
        drawer.innerHTML = QUICK_LINKS.map(q => `
            <a href="${q.url}" target="_blank" rel="noopener noreferrer" onclick="toggleFullMenuDrawer(false)" class="drawer-quick-compact">
                <span class="text-ktu-gold shrink-0">${icon(q.icon, 'w-5 h-5')}</span>
                <div class="min-w-0">
                    <div class="text-xs font-extrabold leading-tight truncate">${q.title}</div>
                    <div class="text-[10px] text-slate-300 font-semibold leading-tight truncate mt-0.5">${q.sub}</div>
                </div>
            </a>
        `).join('');
    }
}

/* ---------- TOAST BİLDİRİM ---------- */
function showToast(msg) {
    const box = document.getElementById('toastBox');
    box.textContent = msg;
    box.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => box.classList.add('hidden'), 3200);
}


/* ---------- SOLDAN AÇILAN MENÜDE SAĞA AÇILAN KTÜ MEGA MENÜ ---------- */
let activeMegaCatIdx = -1;
let activeMegaSubIdx = 0;
let megaCloseTimer = null;

function renderDrawerMegaCats() {
    const box = document.getElementById('drawerMegaCats');
    if (!box || typeof KTU_MEGA_MENU === 'undefined') return;
    box.innerHTML = KTU_MEGA_MENU.map((cat, idx) => {
        if (cat.directUrl) {
            const catLabel = (typeof tMega === 'function') ? tMega(cat.title) : cat.title;
            return `
                <a href="${cat.directUrl}" target="_blank" rel="noopener noreferrer"
                    onmouseenter="closeMegaFlyout()"
                    onclick="toggleFullMenuDrawer(false)"
                    class="mega-cat-btn">
                    <span>${catLabel}</span>
                    <span class="mega-cat-arrow" aria-hidden="true">↗</span>
                </a>
            `;
        }
        const catLabel = (typeof tMega === 'function') ? tMega(cat.title) : cat.title;
        return `
            <button type="button" data-mega-cat="${idx}"
                onmouseenter="openMegaFlyout(${idx})"
                onclick="openMegaFlyout(${idx})"
                class="mega-cat-btn ${idx === activeMegaCatIdx ? 'is-active' : ''}">
                <span>${catLabel}</span>
                <span class="mega-cat-arrow" aria-hidden="true">›</span>
            </button>
        `;
    }).join('');

    const flyout = document.getElementById('megaMenuFlyout');
    const drawer = document.getElementById('fullMenuDrawer');
    if (flyout && drawer && !box.dataset.megaBound) {
        box.dataset.megaBound = '1';
        const cancelClose = () => clearTimeout(megaCloseTimer);
        const scheduleClose = () => {
            if (!window.matchMedia('(min-width: 768px)').matches) return;
            clearTimeout(megaCloseTimer);
            megaCloseTimer = setTimeout(closeMegaFlyout, 220);
        };
        box.addEventListener('mouseenter', cancelClose);
        box.addEventListener('mouseleave', scheduleClose);
        flyout.addEventListener('mouseenter', cancelClose);
        flyout.addEventListener('mouseleave', scheduleClose);
    }
}

function openMegaFlyout(catIdx, subIdx = 0) {
    clearTimeout(megaCloseTimer);
    if (typeof KTU_MEGA_MENU === 'undefined' || !KTU_MEGA_MENU[catIdx] || !KTU_MEGA_MENU[catIdx].groups) return;
    activeMegaCatIdx = catIdx;
    activeMegaSubIdx = subIdx;

    document.querySelectorAll('#drawerMegaCats .mega-cat-btn').forEach((btn, i) => {
        btn.classList.toggle('is-active', i === catIdx);
    });

    const cat = KTU_MEGA_MENU[catIdx];
    const titleEl = document.getElementById('megaFlyoutTitle');
    if (titleEl) titleEl.textContent = (typeof tMega === 'function') ? tMega(cat.title) : cat.title;

    renderMegaFlyoutContent();

    const flyout = document.getElementById('megaMenuFlyout');
    if (flyout) {
        flyout.classList.add('is-open');
        flyout.setAttribute('aria-hidden', 'false');
    }
}

function selectMegaSub(subIdx) {
    activeMegaSubIdx = subIdx;
    renderMegaFlyoutContent();
}

function handleMegaPlaceholder(e, label) {
    e.preventDefault();
    showToast(`"${label}" bağlantısı yakında eklenecektir.`);
}

function renderMegaFlyoutContent() {
    const cat = KTU_MEGA_MENU[activeMegaCatIdx];
    if (!cat) return;
    const subCol = document.getElementById('megaFlyoutSubs');
    const linksCol = document.getElementById('megaFlyoutLinks');
    if (!subCol || !linksCol) return;

    subCol.innerHTML = cat.groups.map((g, i) => `
        <button type="button"
            onmouseenter="selectMegaSub(${i})"
            onclick="selectMegaSub(${i})"
            class="mega-sub-btn ${i === activeMegaSubIdx ? 'is-active' : ''}">
            <span>${(typeof tMega === 'function') ? tMega(g.name) : g.name}</span>
            <span class="mega-sub-chev" aria-hidden="true">»</span>
        </button>
    `).join('');

    const activeGroup = cat.groups[activeMegaSubIdx] || cat.groups[0];
    linksCol.innerHTML = activeGroup.links.map(item => {
        const lbl = (typeof tMega === 'function') ? tMega(item.label) : item.label;
        const isExternal = item.url.startsWith('http');
        const isPlaceholder = item.url === '#';
        if (isPlaceholder) {
            return `<a href="#" onclick="handleMegaPlaceholder(event, '${lbl.replace(/'/g, "\\'")}')" class="mega-link-item"><span>${lbl}</span></a>`;
        }
        const extAttrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${item.url}"${extAttrs} onclick="toggleFullMenuDrawer(false)" class="mega-link-item"><span>${lbl}</span>${isExternal ? '<span class="text-[10px] opacity-60">↗</span>' : ''}</a>`;
    }).join('');
}

function closeMegaFlyout() {
    clearTimeout(megaCloseTimer);
    activeMegaCatIdx = -1;
    document.querySelectorAll('#drawerMegaCats .mega-cat-btn').forEach(btn => btn.classList.remove('is-active'));
    const flyout = document.getElementById('megaMenuFlyout');
    if (flyout) {
        flyout.classList.remove('is-open');
        flyout.setAttribute('aria-hidden', 'true');
    }
}

/* ---------- BAŞLATMA ---------- */
document.addEventListener('DOMContentLoaded', () => {
    renderQuickLinks();
    renderDrawerMegaCats();
    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    updateScrollEffects();
    syncOrbitalAria();
});
