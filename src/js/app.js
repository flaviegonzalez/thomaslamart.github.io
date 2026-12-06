import { SITE_CONFIG } from '../data/portfolio.data.js';
import { I18nManager } from './i18n.js';
import { CaseModalController } from './modal.js';
import {
  renderHeroKpis,
  renderValuePillars,
  renderCaseStudies,
  renderEcosystem,
  renderCareerTimeline,
} from './renderers.js';
import { showToast, copyToClipboard, initScrollReveal } from './utils.js';
import { initChessElo } from './chess.js';

class PortfolioApp {
  constructor() {
    this.i18n = new I18nManager('fr');
    this.modal = new CaseModalController(this.i18n);
  }

  init() {
    this.bindGlobalControls();
    this.i18n.onChange((lang) => this.renderAll(lang));
    this.i18n.setLang(this.i18n.getLang());
    initScrollReveal();
    initChessElo();
  }

  renderAll(lang) {
    renderHeroKpis(lang);
    renderValuePillars(lang);
    renderCaseStudies(lang, this.i18n.t('cases.readMore'), (caseId) =>
      this.modal.open(caseId)
    );
    renderEcosystem(lang);
    renderCareerTimeline(lang);
  }

  bindGlobalControls() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.i18n.setLang(btn.dataset.lang);
      });
    });

    const copyBtn = document.getElementById('copyEmailBtn');
    copyBtn?.addEventListener('click', () => {
      copyToClipboard(SITE_CONFIG.email, this.i18n.t('footer.copiedMsg'));
    });

    const cvLink = document.getElementById('cvDownloadLink');
    cvLink?.addEventListener('click', async (event) => {
      try {
        const res = await fetch(SITE_CONFIG.cvPath, { method: 'HEAD' });
        if (!res.ok) {
          event.preventDefault();
          showToast(this.i18n.t('footer.cvMsg'));
        }
      } catch (_) {
        event.preventDefault();
        showToast(this.i18n.t('footer.cvMsg'));
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const app = new PortfolioApp();
  app.init();
});
