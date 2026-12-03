import { UI_STRINGS } from '../data/portfolio.data.js';

const STORAGE_KEY = 'tl_portfolio_lang';

export class I18nManager {
  constructor(defaultLang = 'fr') {
    const saved = localStorage.getItem(STORAGE_KEY);
    this.lang = saved === 'fr' || saved === 'en' ? saved : defaultLang;
    this.listeners = new Set();
  }

  getLang() {
    return this.lang;
  }

  t(key) {
    return UI_STRINGS[this.lang]?.[key] ?? key;
  }

  onChange(callback) {
    this.listeners.add(callback);
  }

  setLang(newLang) {
    if (newLang !== 'fr' && newLang !== 'en') return;
    this.lang = newLang;
    localStorage.setItem(STORAGE_KEY, newLang);
    document.documentElement.lang = newLang;
    this.applyStaticDomTranslations();
    this.updateSwitcherButtons();
    this.listeners.forEach((cb) => cb(newLang));
  }

  applyStaticDomTranslations() {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const translated = this.t(key);
      if (translated) {
        el.textContent = translated;
      }
    });
  }

  updateSwitcherButtons() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const isActive = btn.dataset.lang === this.lang;
      btn.className = isActive
        ? 'lang-btn px-2.5 py-1 rounded-full bg-accentRed text-white transition-all cursor-pointer'
        : 'lang-btn px-2.5 py-1 rounded-full text-inkSecondary hover:text-inkPrimary transition-all cursor-pointer';
    });
  }
}
