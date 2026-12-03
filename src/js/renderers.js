import {
  HERO_KPIS,
  VALUE_PILLARS,
  CASE_STUDIES,
  ECOSYSTEM_BLOCKS,
  CAREER_TIMELINE,
} from '../data/portfolio.data.js';

export function renderHeroKpis(lang) {
  const container = document.getElementById('hero-kpis');
  if (!container) return;

  container.innerHTML = HERO_KPIS[lang]
    .map(
      (kpi) => `
      <div class="bg-cardBg border border-hairline rounded-2xl p-5 hover:border-accentRed/50 transition-colors">
        <div class="font-editorial text-3xl sm:text-4xl font-semibold text-inkPrimary mb-1">
          ${kpi.value} ${kpi.unit ? `<span class="text-accentRed">${kpi.unit}</span>` : ''}
        </div>
        <p class="text-xs sm:text-[13px] text-inkSecondary leading-snug">
          ${kpi.label}
        </p>
      </div>
    `
    )
    .join('');
}

export function renderValuePillars(lang) {
  const container = document.getElementById('pillars-grid');
  if (!container) return;

  container.innerHTML = VALUE_PILLARS[lang]
    .map(
      (pillar) => `
      <article class="reveal is-visible bg-cardBg border border-hairline rounded-2xl p-7 sm:p-8 flex flex-col justify-between hover:border-accentRed/50 transition-all shadow-editorial">
        <div>
          <div class="w-11 h-11 rounded-xl bg-bgMain border border-hairline flex items-center justify-center text-accentRed font-editorial text-xl font-semibold mb-6">
            ${pillar.number}
          </div>
          <h3 class="font-editorial text-2xl font-semibold text-inkPrimary mb-3 leading-snug">
            ${pillar.title}
          </h3>
          <p class="text-sm text-inkSecondary leading-relaxed">
            ${pillar.description}
          </p>
        </div>
        <div class="mt-7 pt-4 border-t border-hairline text-[11px] uppercase tracking-[0.12em] font-medium text-inkSecondary">
          ${pillar.footerTag}
        </div>
      </article>
    `
    )
    .join('');
}

export function renderCaseStudies(lang, readMoreLabel, onOpenModal) {
  const container = document.getElementById('cases-grid');
  if (!container) return;

  container.innerHTML = CASE_STUDIES[lang]
    .map(
      (item) => `
      <article class="case-card reveal is-visible bg-cardBg border border-hairline rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-editorial">
        <div>
          <div class="flex items-center justify-between gap-3 mb-4">
            <span class="font-editorial text-2xl font-semibold text-accentRed">${item.index}</span>
            <span class="text-[11px] uppercase tracking-[0.12em] text-inkSecondary font-medium">Case Study</span>
          </div>

          <h3 class="font-editorial text-2xl font-semibold text-inkPrimary mb-3.5 leading-snug">
            ${item.title}
          </h3>

          <div class="flex flex-wrap gap-2 mb-4">
            ${item.tags
              .map(
                (tag) => `
              <span class="px-2.5 py-1 rounded-full bg-bgMain border border-hairline text-[11px] font-medium text-inkPrimary">
                ${tag}
              </span>
            `
              )
              .join('')}
          </div>

          <p class="text-sm text-inkSecondary leading-relaxed mb-6">
            ${item.summary}
          </p>
        </div>

        <div class="pt-4 border-t border-hairline flex items-center justify-between">
          <button
            type="button"
            data-case-id="${item.id}"
            class="open-case-btn inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-accentNavy hover:text-accentRed transition-colors cursor-pointer group"
          >
            <span>${readMoreLabel}</span>
            <svg class="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </button>
        </div>
      </article>
    `
    )
    .join('');

  container.querySelectorAll('.open-case-btn').forEach((btn) => {
    btn.addEventListener('click', () => onOpenModal(btn.dataset.caseId));
  });
}

export function renderEcosystem(lang) {
  const container = document.getElementById('ecosystem-grid');
  if (!container) return;

  container.innerHTML = ECOSYSTEM_BLOCKS[lang]
    .map(
      (block) => `
      <div class="${block.span} reveal is-visible bg-cardBg border border-hairline rounded-2xl p-7 sm:p-8 hover:border-accentRed/45 transition-colors shadow-editorial">
        <div class="flex items-center justify-between mb-4">
          <span class="text-[11px] uppercase tracking-[0.14em] font-semibold text-accentRed">${block.eyebrow}</span>
          <span class="text-xs text-inkSecondary font-medium">${block.meta}</span>
        </div>
        <h3 class="font-editorial text-2xl font-semibold text-inkPrimary mb-3">
          ${block.title}
        </h3>
        <p class="text-sm text-inkSecondary leading-relaxed">
          ${block.description}
        </p>
      </div>
    `
    )
    .join('');
}

export function renderCareerTimeline(lang) {
  const container = document.getElementById('career-timeline');
  if (!container) return;

  container.innerHTML = CAREER_TIMELINE[lang]
    .map(
      (role) => `
      <div class="relative reveal is-visible">
        <span class="absolute -left-[31px] sm:-left-[47px] top-1.5 w-3.5 h-3.5 rounded-full ${role.dotStyle} ring-4 ring-bgMain"></span>
        <div class="bg-cardBg border border-hairline rounded-2xl p-6 sm:p-8 shadow-editorial">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <span class="text-xs font-semibold uppercase tracking-[0.14em] text-accentRed">${role.period}</span>
            <span class="text-xs text-inkSecondary font-medium">${role.company}</span>
          </div>
          <h3 class="font-editorial text-2xl font-semibold text-inkPrimary mb-3">
            ${role.title}
          </h3>
          <p class="text-sm text-inkSecondary leading-relaxed italic">
            ${role.description}
          </p>
        </div>
      </div>
    `
    )
    .join('');
}
