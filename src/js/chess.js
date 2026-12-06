import { SITE_CONFIG } from '../data/portfolio.data.js';

const REFRESH_MS = 5 * 60 * 1000;

/**
 * Affiche l'Elo rapide en direct depuis l'API publique chess.com.
 * Rafraîchit toutes les 5 minutes et au retour sur l'onglet.
 */
export function initChessElo() {
  const box = document.getElementById('chessElo');
  const valueEl = document.getElementById('chessEloValue');
  const timeEl = document.getElementById('chessEloTime');
  if (!box || !valueEl || !timeEl) return;

  const url = `https://api.chess.com/pub/player/${SITE_CONFIG.chessUsername}/stats`;
  let lastFetch = 0;

  async function refresh() {
    lastFetch = Date.now();
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const rating = data.chess_rapid?.last?.rating;
      if (typeof rating !== 'number') throw new Error('No rapid rating');

      valueEl.textContent = String(rating);
      timeEl.textContent = new Date().toLocaleTimeString('fr-FR', {
        hour: '2-digit',
        minute: '2-digit',
      });
      box.dataset.state = 'ok';
    } catch (_) {
      // On garde la dernière valeur connue si on en a une.
      if (box.dataset.state !== 'ok') {
        valueEl.textContent = '—';
        box.dataset.state = 'error';
      }
    }
  }

  refresh();
  setInterval(() => {
    if (!document.hidden) refresh();
  }, REFRESH_MS);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && Date.now() - lastFetch > REFRESH_MS) refresh();
  });
}
