/* =====================================================================
   programs.js — "Programını Bul" sayfası (arama + birim/fakülte filtresi)
   Program verileri js/data.js içindeki PROGRAMS_DATA dizisindedir.
   ===================================================================== */

let currentUnitFilter = 'Tümü';
let currentFacultyCode = '';

function setUnitFilter(group) {
    currentUnitFilter = group;
    currentFacultyCode = '';
    renderProgramFilters();
    renderPrograms();
}

function resetProgramFilters() {
    currentUnitFilter = 'Tümü';
    currentFacultyCode = '';
    const inp = document.getElementById('programSearchInput');
    if (inp) inp.value = '';
    if (window.history && window.history.replaceState) {
        window.history.replaceState({}, '', 'programlar.html');
    }
    renderProgramFilters();
    renderPrograms();
}

function renderProgramFilters() {
    const groups = [
        { id: 'Tümü', label: t('groupAll') },
        { id: 'Fakülteler', label: t('groupFac') },
        { id: 'Enstitüler', label: t('groupInst') },
        { id: 'MYO', label: t('groupMyo') }
    ];
    document.getElementById('programFilterBtns').innerHTML = groups.map(g => `
        <button type="button" onclick="setUnitFilter('${g.id}')" class="px-3.5 py-2 text-xs font-extrabold uppercase tracking-wider rounded-[2px] border transition-colors cursor-pointer ${currentUnitFilter === g.id && !currentFacultyCode ? 'bg-ktu-navy text-white border-ktu-navy' : 'bg-white text-ktu-navy border-slate-300 hover:border-ktu-navy'}">${g.label}</button>
    `).join('');
}

function renderPrograms() {
    const inp = document.getElementById('programSearchInput');
    const q = fold(inp ? inp.value.trim() : '');

    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const tokenGroups = (typeof expandQueryTokens === 'function') ? expandQueryTokens(tokens) : tokens.map(t => [t]);

    const filtered = PROGRAMS_DATA.filter(p => {
        const matchFaculty = !currentFacultyCode || p.code === currentFacultyCode;
        const matchGroup = currentUnitFilter === 'Tümü' || p.group === currentUnitFilter;
        if (!tokens.length) return matchFaculty && matchGroup;
        const hay = fold(`${p.name} ${p.faculty} ${p.score} ${p.code} ${p.lang} ${p.degree} ${p.group}`);
        const matchText = tokenGroups.every(alts => alts.some(alt => hay.includes(alt)));
        return matchFaculty && matchGroup && matchText;
    });

    const activeFac = currentFacultyCode ? FACULTIES_DATA.find(f => f.code === currentFacultyCode) : null;
    const countEl = document.getElementById('programCountText');
    if (countEl) {
        countEl.textContent = activeFac
            ? t('progsListedFac', { fac: activeFac.name, count: filtered.length })
            : t('progsListed', { count: filtered.length });
    }

    const activeBox = document.getElementById('activeFacultyFilterBar');
    if (activeBox) {
        if (activeFac) {
            activeBox.innerHTML = `
                <span class="active-filter-pill">
                    <span>${t('facPill', { name: activeFac.name, code: activeFac.code })}</span>
                    <button type="button" onclick="resetProgramFilters()" class="hover:text-ktu-gold cursor-pointer" aria-label="Fakülte filtresini kaldır">✕</button>
                </span>
            `;
            activeBox.classList.remove('hidden');
        } else {
            activeBox.innerHTML = '';
            activeBox.classList.add('hidden');
        }
    }

    const grid = document.getElementById('programsGrid');
    if (!filtered.length) {
        grid.innerHTML = `
            <div class="empty-state-box">
                <div class="font-display font-black text-lg text-ktu-navy">${t('noProgsTitle')}</div>
                <p class="mt-1.5 text-xs text-slate-600">${t('noProgsDesc')}</p>
                <button type="button" onclick="resetProgramFilters()" class="mt-4 px-5 py-2.5 bg-ktu-navy hover:bg-ktu-admin text-white text-xs font-extrabold uppercase tracking-wider rounded-[2px] transition-colors cursor-pointer">
                    ${t('resetFilters')}
                </button>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(p => {
        const idx = PROGRAMS_DATA.indexOf(p);
        return `
            <article onclick="openProgramDetail(${idx})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();openProgramDetail(${idx});}" tabindex="0" role="button" class="card-zoom bg-white border border-slate-200 border-t-4 ${UNIT_CLASS[p.tone].borderT} p-5 rounded-[2px] cursor-pointer flex flex-col justify-between">
                <div>
                    <div class="flex items-center justify-between gap-2">
                        <span class="px-2 py-0.5 text-[10px] font-extrabold text-white rounded-[2px] ${UNIT_CLASS[p.tone].bg}">${p.code}</span>
                        <span class="text-[10px] font-extrabold uppercase text-slate-500">${p.score} • ${p.degree}</span>
                    </div>
                    <h3 class="mt-3 font-display font-extrabold text-base text-ktu-navy">${p.name}</h3>
                    <p class="mt-1 text-xs text-slate-600">${p.faculty}</p>
                </div>
                <div class="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold">
                    <span class="text-slate-500">${p.lang}</span>
                    <span class="text-ktu-admin">${t('detailShort')}</span>
                </div>
            </article>
        `;
    }).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const facCode = params.get('faculty');
    const initialQ = params.get('q');
    if (facCode && FACULTIES_DATA.some(f => f.code === facCode)) {
        currentFacultyCode = facCode;
    }
    if (initialQ) {
        const inp = document.getElementById('programSearchInput');
        if (inp) inp.value = initialQ;
    }
    renderProgramFilters();
    renderPrograms();
});
