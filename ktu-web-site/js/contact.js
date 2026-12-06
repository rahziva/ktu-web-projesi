/* =====================================================================
   contact.js — "İletişim & SSS" sayfası
   Sıkça sorulan sorular akordeonu ve iletişim formu.
   ===================================================================== */

function renderFaq() {
    document.getElementById('faqAccordion').innerHTML = FAQ_DATA.map((item, idx) => `
        <div id="faqCard-${idx}" class="faq-card card-zoom card-zoom-wide border border-slate-200 rounded-[2px] bg-white">
            <button type="button" onclick="toggleFaqItem(${idx})" aria-expanded="false" aria-controls="faqAns-${idx}" class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-extrabold text-xs sm:text-sm text-ktu-navy cursor-pointer">
                <span>${item.q}</span>
                <span id="faqIcon-${idx}" class="faq-icon text-ktu-admin text-xl leading-none shrink-0">+</span>
            </button>
            <div id="faqAns-${idx}" class="faq-panel"><div><div class="faq-answer px-5 pb-4 pt-3 text-xs text-slate-600 leading-relaxed border-t border-slate-100">${item.a}</div></div></div>
        </div>
    `).join('');
}

function toggleFaqItem(idx) {
    const card = document.getElementById('faqCard-' + idx);
    const open = card.classList.toggle('open');
    document.getElementById('faqAns-' + idx).classList.toggle('open', open);
    card.querySelector('button').setAttribute('aria-expanded', String(open));
}

function handleContactSubmit(event) {
    event.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const topic = document.getElementById('cTopic').value;
    const msg = document.getElementById('cMsg').value.trim();
    const fb = document.getElementById('contactFeedback');

    if (fb) {
        const mailtoHref = `mailto:information@ktu.edu.tr?subject=${encodeURIComponent('[KTÜ İletişim] ' + topic)}&body=${encodeURIComponent(name + ':\n\n' + msg)}`;
        fb.innerHTML = `
            <div class="font-extrabold">${t('msgReceivedTitle')}</div>
            <p class="mt-1">${t('msgReceivedBody', { name, topic, href: mailtoHref })}</p>
        `;
        fb.classList.remove('hidden');
    }

    event.target.reset();
    showToast(t('msgToast', { name }));
}

document.addEventListener('DOMContentLoaded', renderFaq);
