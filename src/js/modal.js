import { CASE_STUDIES } from '../data/portfolio.data.js';

export class CaseModalController {
  constructor(i18n) {
    this.i18n = i18n;
    this.modal = document.getElementById('caseModal');
    this.closeBtn = document.getElementById('closeModalBtn');
    this.lastFocusedElement = null;
    this.bindEvents();
  }

  bindEvents() {
    if (!this.modal) return;

    this.closeBtn?.addEventListener('click', () => this.close());

    this.modal.addEventListener('click', (event) => {
      if (event.target === this.modal) {
        this.close();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.modal.classList.contains('open')) {
        this.close();
      }
    });
  }

  open(caseId) {
    const lang = this.i18n.getLang();
    const item = CASE_STUDIES[lang]?.find((c) => c.id === caseId);
    if (!item || !this.modal) return;

    this.lastFocusedElement = document.activeElement;

    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalTags').innerHTML = item.tags
      .map(
        (tag) =>
          `<span class="px-3 py-1 rounded-full bg-bgMain border border-accentRed/35 text-xs font-medium text-inkPrimary">${tag}</span>`
      )
      .join('');

    document.getElementById('modalLabelContext').textContent = this.i18n.t('modal.context');
    document.getElementById('modalLabelChallenge').textContent = this.i18n.t('modal.challenge');
    document.getElementById('modalLabelActions').textContent = this.i18n.t('modal.actions');
    document.getElementById('modalLabelImpact').textContent = this.i18n.t('modal.impact');

    document.getElementById('modalContext').textContent = item.context;
    document.getElementById('modalChallenge').textContent = item.challenge;
    document.getElementById('modalActions').textContent = item.actions;
    document.getElementById('modalImpact').textContent = item.impact;

    this.modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    this.closeBtn?.focus();
  }

  close() {
    if (!this.modal) return;
    this.modal.classList.remove('open');
    document.body.style.overflow = '';
    this.lastFocusedElement?.focus();
  }
}
