/* ============================================================
   AfroBeautyTwin-AI — Utilitaires généraux (notifications, stockage, format)
   ============================================================ */

const Store = {
  get(key, fallback = null) {
    try { const v = localStorage.getItem('abt_' + key); return v ? JSON.parse(v) : fallback; }
    catch (e) { return fallback; }
  },
  set(key, value) { localStorage.setItem('abt_' + key, JSON.stringify(value)); },
  remove(key) { localStorage.removeItem('abt_' + key); }
};

function formatEuro(n) { return n.toFixed(2).replace('.', ',') + ' €'; }

function toast(message, type = 'default') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }
  const t = document.createElement('div');
  t.className = 'toast ' + type;
  const ico = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info';
  t.innerHTML = `<span class="ico"><i data-lucide="${ico}" width="18"></i></span><span>${message}</span>`;
  container.appendChild(t);
  if (window.lucide) lucide.createIcons();
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 320); }, 2800);
}

function openModal(html) {
  const back = document.createElement('div');
  back.className = 'modal-backdrop';
  back.innerHTML = `<div class="modal"><button class="modal-close" aria-label="Fermer"><i data-lucide="x" width="20"></i></button>${html}</div>`;
  document.body.appendChild(back);
  back.addEventListener('click', e => { if (e.target === back) back.remove(); });
  back.querySelector('.modal-close').addEventListener('click', () => back.remove());
  if (window.lucide) lucide.createIcons();
  return back;
}

function starsHtml(note) {
  const full = Math.round(note);
  return '★'.repeat(full) + '☆'.repeat(5 - full);
}

function stockLabel(p) {
  if (p.stock <= 0) return '<span class="stock-hint out">Rupture de stock</span>';
  if (p.stock <= p.stockMin) return `<span class="stock-hint low">Stock faible — ${p.stock} restants</span>`;
  return '<span class="stock-hint ok">En stock</span>';
}

/* Point d'extension pour un futur backend : remplacez ces appels par des fetch() vers l'API */
const API = {
  getProducts: async () => DATA.products,
  getProduct: async id => DATA.products.find(p => p.id === id),
  saveProfile: async profil => Store.set('profil', profil),   // futur : POST /api/clients/{id}/profil
  getProfile: async () => Store.get('profil', null)
};
