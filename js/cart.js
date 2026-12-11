/* ============================================================
   AfroBeautyTwin-AI — Panier (localStorage)
   ============================================================ */

const Cart = (() => {
  function get() { return Store.get('panier', []); }
  function save(cart) { Store.set('panier', cart); window.dispatchEvent(new Event('abt:cart-changed')); }

  return {
    add(id, qte = 1) {
      const cart = get();
      const line = cart.find(l => l.id === id);
      const p = DATA.products.find(x => x.id === id);
      if (p && p.stock <= 0) { toast('Produit en rupture de stock.', 'error'); return; }
      if (line) line.qte += qte; else cart.push({ id, qte });
      save(cart);
    },
    setQty(id, qte) {
      let cart = get();
      const line = cart.find(l => l.id === id);
      if (!line) return;
      line.qte = Math.max(1, qte);
      save(cart);
    },
    remove(id) { save(get().filter(l => l.id !== id)); },
    clear() { save([]); },
    total() { return get().reduce((s, l) => { const p = DATA.products.find(x => x.id === l.id); return s + (p ? p.prix * l.qte : 0); }, 0); },
    count() { return get().reduce((s, l) => s + l.qte, 0); },
    get, save
  };
})();

/* Page panier */
document.addEventListener('DOMContentLoaded', () => {
  const listEl = document.getElementById('cart-list');
  if (!listEl) return;

  function render() {
    const cart = Cart.get();
    if (!cart.length) {
      listEl.innerHTML = `<div class="empty-state">
        <div class="ico"><i data-lucide="shopping-bag" width="44"></i></div>
        <h3>Votre panier est vide</h3><p>Découvrez nos produits phares et laissez-vous conseiller.</p>
        <a href="boutique.html" class="btn btn-vert" style="margin-top:14px">Explorer la boutique</a></div>`;
      document.getElementById('cart-summary').innerHTML = '';
      if (window.lucide) lucide.createIcons();
      return;
    }
    listEl.innerHTML = cart.map(l => {
      const p = DATA.products.find(x => x.id === l.id);
      if (!p) return '';
      return `<div class="cart-line" data-id="${p.id}">
        <img src="${p.image}" alt="${p.nom}">
        <div class="cart-line-info">
          <a href="produit.html?id=${p.id}"><strong>${p.nom}</strong></a>
          <span class="cart-line-price">${formatEuro(p.prix)} / unité</span>
          ${stockLabel(p)}
        </div>
        <div class="qty-selector">
          <button class="qty-minus" aria-label="Diminuer">−</button>
          <input type="number" min="1" value="${l.qte}" class="qty-input" aria-label="Quantité">
          <button class="qty-plus" aria-label="Augmenter">+</button>
        </div>
        <strong class="cart-line-total">${formatEuro(p.prix * l.qte)}</strong>
        <button class="remove-line" aria-label="Supprimer"><i data-lucide="trash-2" width="18"></i></button>
      </div>`;
    }).join('');

    const sousTotal = Cart.total();
    const livraison = sousTotal >= 50 ? 0 : 4.90;
    document.getElementById('cart-summary').innerHTML = `
      <h3>Résumé de la commande</h3>
      <div class="summary-row"><span>Sous-total</span><strong>${formatEuro(sousTotal)}</strong></div>
      <div class="summary-row"><span>Livraison</span><strong>${livraison === 0 ? 'Offerte' : formatEuro(livraison)}</strong></div>
      ${sousTotal < 50 ? `<p class="summary-hint">Plus que ${formatEuro(50 - sousTotal)} pour la livraison offerte !</p>` : ''}
      <div class="summary-row total"><span>Total</span><strong>${formatEuro(sousTotal + livraison)}</strong></div>
      <button class="btn btn-or" id="checkout-btn" style="width:100%;justify-content:center">Passer commande</button>
      <button class="btn btn-contour-vert" id="clear-cart" style="width:100%;justify-content:center;margin-top:10px">Vider le panier</button>`;

    if (window.lucide) lucide.createIcons();

    // Interactions
    listEl.querySelectorAll('.cart-line').forEach(lineEl => {
      const id = lineEl.dataset.id;
      const input = lineEl.querySelector('.qty-input');
      lineEl.querySelector('.qty-minus').onclick = () => { Cart.setQty(id, +input.value - 1); render(); };
      lineEl.querySelector('.qty-plus').onclick = () => { Cart.setQty(id, +input.value + 1); render(); };
      input.onchange = () => { Cart.setQty(id, +input.value || 1); render(); };
      lineEl.querySelector('.remove-line').onclick = () => { Cart.remove(id); toast('Produit retiré du panier.'); render(); };
    });
    document.getElementById('clear-cart').onclick = () => { Cart.clear(); toast('Panier vidé.'); render(); };
    document.getElementById('checkout-btn').onclick = () => {
      openModal(`<h3>Commande simulée</h3>
        <p style="color:var(--gris-texte);font-size:14.5px">Cette version front-end simule la commande. Dans la version finale, celle-ci sera transmise au backend qui actualisera les jumeaux commercial et client.</p>
        <div class="disclaimer" style="margin-top:14px"><i data-lucide="info" width="18"></i><span>Un e-mail de confirmation serait envoyé et les stocks mis à jour automatiquement.</span></div>`);
    };
  }
  render();
});
