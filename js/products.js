/* ============================================================
   AfroBeautyTwin-AI — Catalogue : cartes, filtres, tri, recherche, pagination
   ============================================================ */

const ProductsUI = (() => {
  let state = { q: '', cats: [], prixMin: null, prixMax: null, tri: 'populaire', visible: 8 };

  function filtre(p) {
    if (state.q && !(p.nom + ' ' + p.description + ' ' + p.ingredients.join(' ')).toLowerCase().includes(state.q)) return false;
    if (state.cats.length && !state.cats.includes(p.categorie)) return false;
    if (state.prixMin !== null && p.prix < state.prixMin) return false;
    if (state.prixMax !== null && p.prix > state.prixMax) return false;
    return true;
  }

  function trie(liste) {
    const l = [...liste];
    switch (state.tri) {
      case 'prix-asc': return l.sort((a, b) => a.prix - b.prix);
      case 'prix-desc': return l.sort((a, b) => b.prix - a.prix);
      case 'note': return l.sort((a, b) => b.note - a.note || b.nbAvis - a.nbAvis);
      case 'nom': return l.sort((a, b) => a.nom.localeCompare(b.nom));
      default: return l.sort((a, b) => b.nbAvis - a.nbAvis);
    }
  }

  function cardHtml(p) {
    const wishlist = Store.get('wishlist', []);
    const liked = wishlist.includes(p.id);
    return `
    <article class="product-card" data-id="${p.id}">
      <div class="card-media">
        ${p.badge ? `<span class="product-badge ${p.badge === 'Promo' ? 'promo' : ''}">${p.badge}</span>` : ''}
        <button class="wishlist-btn ${liked ? 'active' : ''}" aria-label="Ajouter aux favoris">
          <i data-lucide="heart" width="17"></i>
        </button>
        <a href="produit.html?id=${p.id}"><img src="${p.image}" alt="${p.nom}" loading="lazy"></a>
      </div>
      <div class="card-body">
        <a href="produit.html?id=${p.id}"><h3>${p.nom}</h3></a>
        <div class="card-rating"><span class="stars">${starsHtml(p.note)}</span> ${p.note.toFixed(1)} <span>(${p.nbAvis > 999 ? (p.nbAvis/1000).toFixed(1).replace('.',',') + 'k' : p.nbAvis})</span></div>
        ${stockLabel(p)}
        <div class="card-price-row">
          <span class="card-price">${formatEuro(p.prix)}</span>
          <button class="add-cart-btn" ${p.stock <= 0 ? 'disabled title="Rupture de stock"' : 'aria-label="Ajouter au panier"'}>
            <i data-lucide="shopping-cart" width="17"></i>
          </button>
        </div>
      </div>
    </article>`;
  }

  function bindCards(container) {
    container.querySelectorAll('.product-card').forEach(card => {
      const id = card.dataset.id;
      const p = DATA.products.find(x => x.id === id);
      card.querySelector('.add-cart-btn')?.addEventListener('click', () => {
        Cart.add(id, 1);
        toast(`« ${p.nom} » ajouté au panier.`, 'success');
      });
      card.querySelector('.wishlist-btn')?.addEventListener('click', e => {
        const btn = e.currentTarget;
        const wl = Store.get('wishlist', []);
        if (wl.includes(id)) { wl.splice(wl.indexOf(id), 1); btn.classList.remove('active'); }
        else { wl.push(id); btn.classList.add('active'); toast('Ajouté à vos favoris.', 'success'); }
        Store.set('wishlist', wl);
      });
    });
  }

  return {
    renderGrid(container, opts = {}) {
      let liste = trie(DATA.products.filter(filtre));
      const countEl = document.querySelector(opts.countSelector);
      if (countEl) countEl.textContent = `${liste.length} produit${liste.length > 1 ? 's' : ''}`;
      const shown = opts.noPagination ? liste : liste.slice(0, state.visible);
      container.innerHTML = shown.length
        ? shown.map(cardHtml).join('')
        : `<div class="empty-state" style="grid-column:1/-1">
             <div class="ico"><i data-lucide="search-x" width="44"></i></div>
             <h3>Aucun produit trouvé</h3><p>Essayez de modifier vos filtres ou votre recherche.</p>
           </div>`;
      bindCards(container);
      if (window.lucide) lucide.createIcons();

      const chips = document.querySelector(opts.chipsSelector);
      if (chips) {
        const items = [];
        if (state.q) items.push({ k: 'q', label: `« ${state.q} »` });
        state.cats.forEach(c => items.push({ k: 'cat', label: (DATA.categories.find(x => x.id === c) || {}).nom || c, val: c }));
        if (state.prixMin !== null) items.push({ k: 'pmin', label: `Prix ≥ ${state.prixMin} €` });
        if (state.prixMax !== null) items.push({ k: 'pmax', label: `Prix ≤ ${state.prixMax} €` });
        chips.innerHTML = items.map(it => `<span class="chip">${it.label}<button data-chip="${it.k}" data-val="${it.val || ''}" aria-label="Retirer ce filtre">✕</button></span>`).join('');
        chips.querySelectorAll('[data-chip]').forEach(b => b.addEventListener('click', () => {
          if (b.dataset.chip === 'q') { state.q = ''; const si = document.querySelector('[data-boutique-search]'); if (si) si.value = ''; }
          if (b.dataset.chip === 'cat') { state.cats = state.cats.filter(c => c !== b.dataset.val); const cb = document.querySelector(`[data-filter-cat][value="${b.dataset.val}"]`); if (cb) cb.checked = false; }
          if (b.dataset.chip === 'pmin') { state.prixMin = null; const el = document.querySelector('[data-filter-pmin]'); if (el) el.value = ''; }
          if (b.dataset.chip === 'pmax') { state.prixMax = null; const el = document.querySelector('[data-filter-pmax]'); if (el) el.value = ''; }
          state.visible = 8; this.renderGrid(container, opts);
        }));
      }

      const more = document.querySelector(opts.moreSelector);
      if (more) {
        more.style.display = (!opts.noPagination && liste.length > state.visible) ? 'inline-flex' : 'none';
        more.onclick = () => { state.visible += 8; this.renderGrid(container, opts); };
      }
    },
    bindFilters(onChange) {
      document.querySelectorAll('[data-filter-cat]').forEach(cb => {
        cb.addEventListener('change', () => {
          state.cats = [...document.querySelectorAll('[data-filter-cat]:checked')].map(c => c.value);
          state.visible = 8; onChange();
        });
      });
      const pmin = document.querySelector('[data-filter-pmin]'), pmax = document.querySelector('[data-filter-pmax]');
      [pmin, pmax].forEach(i => i?.addEventListener('input', () => {
        state.prixMin = pmin.value ? +pmin.value : null;
        state.prixMax = pmax.value ? +pmax.value : null;
        state.visible = 8; onChange();
      }));
      document.querySelector('[data-sort]')?.addEventListener('change', e => { state.tri = e.target.value; state.visible = 8; onChange(); });
      // Recherche venant du header (?q=)
      const urlQ = new URLSearchParams(location.search).get('q');
      if (urlQ) state.q = urlQ.toLowerCase();
      const searchInput = document.querySelector('[data-boutique-search]');
      if (searchInput) {
        if (urlQ) searchInput.value = urlQ;
        searchInput.addEventListener('input', () => { state.q = searchInput.value.toLowerCase(); state.visible = 8; onChange(); });
      }
      // Bouton d'effacement de la recherche
      const clearBtn = document.querySelector('[data-search-clear]');
      if (clearBtn && searchInput) {
        const sync = () => clearBtn.classList.toggle('visible', !!searchInput.value);
        searchInput.addEventListener('input', sync); sync();
        clearBtn.addEventListener('click', () => {
          searchInput.value = ''; state.q = ''; state.visible = 8; sync(); onChange(); searchInput.focus();
        });
      }
    },
    resetFilters() {
      state = { ...state, q: '', cats: [], prixMin: null, prixMax: null, visible: 8, tri: 'populaire' };
      const sel = document.querySelector('[data-sort]');
      if (sel) sel.value = 'populaire';
      document.querySelectorAll('[data-filter-cat]').forEach(cb => cb.checked = false);
      const pmin = document.querySelector('[data-filter-pmin]'), pmax = document.querySelector('[data-filter-pmax]');
      if (pmin) pmin.value = ''; if (pmax) pmax.value = '';
      const si = document.querySelector('[data-boutique-search]'); if (si) si.value = '';
    }
  };
})();
