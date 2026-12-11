/* ============================================================
   AfroBeautyTwin-AI — Navigation, menu mobile, recherche, panier badge
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  // Lien actif selon la page courante
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page) a.classList.add('active');
  });

  // Menu mobile
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open);
      document.querySelector('.nav-overlay')?.classList.toggle('show', open);
      toggle.innerHTML = open ? '<i data-lucide="x" width="22"></i>' : '<i data-lucide="menu" width="22"></i>';
      if (window.lucide) lucide.createIcons();
    });
    document.querySelector('.nav-overlay')?.addEventListener('click', () => {
      nav.classList.remove('open');
      document.querySelector('.nav-overlay').classList.remove('show');
      toggle.innerHTML = '<i data-lucide="menu" width="22"></i>';
      if (window.lucide) lucide.createIcons();
    });
  }

  // Barre de recherche (header)
  const searchToggle = document.querySelector('[data-search-toggle]');
  const searchBar = document.querySelector('.search-bar');
  if (searchToggle && searchBar) {
    searchToggle.addEventListener('click', () => searchBar.classList.toggle('open'));
    searchBar.querySelector('form')?.addEventListener('submit', e => {
      e.preventDefault();
      const q = searchBar.querySelector('input').value.trim();
      if (q) location.href = 'boutique.html?q=' + encodeURIComponent(q);
    });
  }

  // Badge panier
  function refreshBadge() {
    const badge = document.querySelector('.cart-badge');
    if (!badge) return;
    const cart = Store.get('panier', []);
    const count = cart.reduce((s, l) => s + l.qte, 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'flex' : 'none';
  }
  refreshBadge();
  window.addEventListener('abt:cart-changed', refreshBadge);

  // Newsletter
  document.querySelectorAll('.newsletter-form').forEach(f => {
    f.addEventListener('submit', e => {
      e.preventDefault();
      const input = f.querySelector('input');
      if (!input.value.match(/^[^@\s]+@[^@\s]+\.[^@\s]+$/)) { toast('Veuillez saisir un email valide.', 'error'); return; }
      toast('Merci ! Vous êtes inscrit à la newsletter.', 'success');
      input.value = '';
    });
  });

  if (window.lucide) lucide.createIcons();
});
