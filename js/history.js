/* =====================================================================
   history.js — "Tarihçe & Kurumsal" sayfası
   Kurumsal değer kartlarını ve Kanuni Yerleşkesi karelerini çizer.
   ===================================================================== */

function renderInstitutionalValues() {
    const grid = document.getElementById('valuesGrid');
    if (!grid) return;
    grid.innerHTML = INSTITUTIONAL_VALUES.map(v => `
        <article class="bg-white border border-slate-200 border-t-4 ${UNIT_CLASS[v.tone].borderT} p-5 rounded-[2px]">
            <span class="inline-block px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-[2px] ${UNIT_CLASS[v.tone].bg}">${v.badge}</span>
            <h3 class="mt-3 font-display font-extrabold text-base text-ktu-navy leading-snug">${v.title}</h3>
            <p class="mt-2 text-xs text-slate-600 leading-relaxed">${v.desc}</p>
        </article>
    `).join('');
}

function renderCampusHighlights() {
    const grid = document.getElementById('campusHighlightsGrid');
    if (!grid) return;
    grid.innerHTML = CAMPUS_HIGHLIGHTS.map(c => `
        <article class="bg-white border border-slate-200 rounded-[2px] overflow-hidden flex flex-col">
            <div class="relative aspect-[16/10] bg-slate-100 overflow-hidden">
                <img src="${c.img}" alt="${c.title}" loading="lazy" class="w-full h-full object-cover">
                <span class="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white rounded-[2px] ${UNIT_CLASS[c.tone].bg}">${c.tag}</span>
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <h3 class="font-display font-extrabold text-base text-ktu-navy leading-snug">${c.title}</h3>
                <p class="mt-2 text-xs text-slate-600 leading-relaxed flex-1">${c.desc}</p>
            </div>
        </article>
    `).join('');
}

document.addEventListener('DOMContentLoaded', () => {
    renderInstitutionalValues();
    renderCampusHighlights();
});
