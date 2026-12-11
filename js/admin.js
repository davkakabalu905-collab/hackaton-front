/* ============================================================
   AfroBeautyTwin-AI — Espace administrateur (données de démonstration)
   ============================================================ */

const Admin = (() => {
  // État modifiable en session (démonstration) ; persistance locale
  let etat = Store.get('admin_etat') || JSON.parse(JSON.stringify(DATA.products.map(p => ({ id: p.id, nom: p.nom, cat: p.categorie, prix: p.prix, stock: p.stock, stockMin: p.stockMin, image: p.image }))));
  function persist() { Store.set('admin_etat', etat); }
  // Les pages admin vivent dans /admin/ : toutes les ressources du projet sont un niveau au-dessus
  const ROOT = '..';
  const asset = chemin => ROOT + '/' + String(chemin).replace(/^\.\//, '');

  const statutClasse = { 'Livrée': 'status-ok', 'En cours': 'status-info', 'Expédiée': 'status-warn', 'Annulée': 'status-danger', 'Actif': 'status-ok', 'En pause': 'status-warn' };
  const catNom = id => (DATA.categories.find(c => c.id === id) || {}).nom || id;

  return {
    etat: () => etat,
    persist,

    /* ---- Dashboard ---- */
    renderDashboard() {
      const ca = DATA.admin.commandes.filter(c => c.statut !== 'Annulée').reduce((s, c) => s + c.total, 0);
      const rupture = etat.filter(p => p.stock <= 0).length;
      const faible = etat.filter(p => p.stock > 0 && p.stock <= p.stockMin).length;
      document.getElementById('stat-ca').textContent = formatEuro(ca);
      document.getElementById('stat-commandes').textContent = DATA.admin.commandes.length;
      document.getElementById('stat-alertes').textContent = rupture + faible;
      document.getElementById('stat-clients').textContent = DATA.admin.clients.length;

      // Graphique des ventes
      const maxV = Math.max(...DATA.admin.ventesMois.map(m => m.valeur));
      document.getElementById('chart-ventes').innerHTML = DATA.admin.ventesMois.map((m, i) => `
        <div class="chart-bar ${i === DATA.admin.ventesMois.length - 1 ? 'gold' : ''}">
          <div class="bar" style="height:${(m.valeur / maxV) * 100}%"></div><small>${m.mois}</small>
        </div>`).join('');

      // Alertes stock
      document.getElementById('dashboard-alertes').innerHTML =
        etat.filter(p => p.stock <= p.stockMin).map(p => `
          <div class="alert-item ${p.stock <= 0 ? 'crit' : 'warn'}">
            <span class="ico"><i data-lucide="${p.stock <= 0 ? 'alert-octagon' : 'alert-triangle'}" width="18"></i></span>
            <div><strong>${p.nom}</strong><small>${p.stock <= 0 ? 'Rupture de stock — réapprovisionnement nécessaire' : `Stock faible : ${p.stock} restants (seuil ${p.stockMin})`}</small></div>
          </div>`).join('') || '<p style="color:var(--gris-texte);font-size:14px">Aucune alerte. Tous les stocks sont au-dessus des seuils.</p>';

      // Commandes récentes
      document.getElementById('dashboard-commandes').innerHTML = DATA.admin.commandes.slice(0, 5).map(c => `
        <tr><td><strong>${c.id}</strong></td><td>${c.client}</td><td>${c.date}</td><td>${formatEuro(c.total)}</td>
        <td><span class="status-pill ${statutClasse[c.statut]}">${c.statut}</span></td></tr>`).join('');
      if (window.lucide) lucide.createIcons();
    },

    /* ---- Produits (CRUD) ---- */
    renderProduits() {
      const tbody = document.getElementById('admin-produits');
      tbody.innerHTML = etat.map(p => `
        <tr>
          <td><div class="product-cell"><img src="${asset(p.image)}" alt="" onerror="this.style.visibility='hidden'"><div><strong>${p.nom}</strong><br><small style="color:var(--gris-texte)">${catNom(p.cat)}</small></div></div></td>
          <td><input type="number" step="0.1" value="${p.prix}" data-prix="${p.id}" style="width:90px;padding:8px;border:1px solid var(--sable);border-radius:8px"></td>
          <td><input type="number" value="${p.stock}" data-stock="${p.id}" style="width:80px;padding:8px;border:1px solid var(--sable);border-radius:8px"></td>
          <td>${p.stock <= 0 ? '<span class="status-pill status-danger">Rupture</span>' : p.stock <= p.stockMin ? '<span class="status-pill status-warn">Faible</span>' : '<span class="status-pill status-ok">OK</span>'}</td>
          <td>
            <button class="btn btn-vert" style="padding:7px 14px;font-size:13px" data-save="${p.id}">Enregistrer</button>
            <button class="btn btn-contour-vert" style="padding:7px 14px;font-size:13px" data-del="${p.id}">Supprimer</button>
          </td>
        </tr>`).join('');

      tbody.querySelectorAll('[data-save]').forEach(b => b.onclick = () => {
        const id = b.dataset.save;
        const ligne = etat.find(p => p.id === id);
        ligne.prix = +document.querySelector(`[data-prix="${id}"]`).value || ligne.prix;
        ligne.stock = Math.max(0, +document.querySelector(`[data-stock="${id}"]`).value || 0);
        persist();
        // Répercute sur le catalogue (jumeau produit) : API PATCH simulée
        const prod = DATA.products.find(p => p.id === id);
        if (prod) { prod.prix = ligne.prix; prod.stock = ligne.stock; }
        toast('Produit mis à jour — le jumeau produit est synchronisé.', 'success');
        this.renderProduits();
      });
      tbody.querySelectorAll('[data-del]').forEach(b => b.onclick = () => {
        const id = b.dataset.del;
        const p = etat.find(x => x.id === id);
        if (confirm(`Supprimer « ${p.nom} » du catalogue ?`)) {
          etat = etat.filter(x => x.id !== id);
          persist(); toast('Produit supprimé du catalogue.');
          this.renderProduits();
        }
      });

      // Formulaire d'ajout
      const form = document.getElementById('form-ajout');
      if (form) form.onsubmit = e => {
        e.preventDefault();
        const nom = document.getElementById('ajout-nom').value.trim();
        const prix = +document.getElementById('ajout-prix').value;
        const stock = +document.getElementById('ajout-stock').value;
        const cat = document.getElementById('ajout-cat').value;
        if (!nom || !prix) { toast('Nom et prix requis.', 'error'); return; }
        etat.push({ id: 'p' + Date.now(), nom, cat, prix, stock, stockMin: 10, image: 'assets/images/products/kit-decouverte-karite-baobab.png' });
        persist(); toast(`« ${nom} » ajouté au catalogue.`, 'success');
        form.reset(); this.renderProduits();
      };
    },

    /* Racine des ressources, réutilisable par d'autres vues admin */
    asset,

    /* ---- Stocks ---- */
    renderStocks() {
      const tbody = document.getElementById('admin-stocks');
      tbody.innerHTML = etat.map(p => {
        const pct = Math.min(100, Math.round((p.stock / Math.max(p.stockMin * 4, 1)) * 100));
        const cls = p.stock <= 0 ? 'stock-out' : p.stock <= p.stockMin ? 'stock-low' : 'stock-ok';
        return `<tr>
          <td><strong>${p.nom}</strong></td>
          <td>${p.stock}</td>
          <td><div class="stock-bar ${cls}"><span style="width:${pct}%"></span></div></td>
          <td>${p.stockMin}</td>
          <td>${p.stock <= p.stockMin ? `<button class="btn btn-or" style="padding:7px 14px;font-size:13px" data-reco="${p.id}">Commander +40</button>` : '—'}</td>
        </tr>`;
      }).join('');
      tbody.querySelectorAll('[data-reco]').forEach(b => b.onclick = () => {
        const p = etat.find(x => x.id === b.dataset.reco);
        p.stock += 40; persist();
        const prod = DATA.products.find(x => x.id === p.id); if (prod) prod.stock = p.stock;
        toast(`Réapprovisionnement simulé : ${p.nom} (+40).`, 'success');
        this.renderStocks();
      });
    },

    /* ---- Commandes ---- */
    renderCommandes() {
      const tbody = document.getElementById('admin-commandes');
      const statuts = ['En cours', 'Expédiée', 'Livrée', 'Annulée'];
      tbody.innerHTML = DATA.admin.commandes.map((c, i) => `
        <tr>
          <td><strong>${c.id}</strong></td><td>${c.client}</td><td>${c.date}</td>
          <td>${c.articles}</td><td>${formatEuro(c.total)}</td>
          <td>
            <select data-cmd="${i}" style="padding:7px 10px;border-radius:8px;border:1px solid var(--sable)">
              ${statuts.map(s => `<option ${s === c.statut ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
        </tr>`).join('');
      tbody.querySelectorAll('[data-cmd]').forEach(sel => sel.onchange = () => {
        DATA.admin.commandes[sel.dataset.cmd].statut = sel.value;
        toast(`Commande ${DATA.admin.commandes[sel.dataset.cmd].id} : statut « ${sel.value} ».`);
        this.renderCommandes();
      });
    },

    /* ---- Clients ---- */
    renderClients() {
      document.getElementById('admin-clients').innerHTML = DATA.admin.clients.map(c => `
        <tr><td><strong>${c.nom}</strong></td><td>${c.email}</td><td>${c.commandes}</td>
        <td>${formatEuro(c.panierMoyen)}</td><td><span class="tag">${c.profil}</span></td></tr>`).join('');
    },

    /* ---- Fournisseurs ---- */
    renderFournisseurs() {
      document.getElementById('admin-fournisseurs').innerHTML = DATA.admin.fournisseurs.map(f => `
        <tr><td><strong>${f.nom}</strong></td><td>${f.pays}</td><td>${f.produits}</td>
        <td><span class="status-pill ${statutClasse[f.statut]}">${f.statut}</span></td><td>${f.délai}</td></tr>`).join('');
    }
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  if (!document.body.classList.contains('admin-body')) return;
  if (document.getElementById('stat-ca')) Admin.renderDashboard();
  if (document.getElementById('admin-produits')) Admin.renderProduits();
  if (document.getElementById('admin-stocks')) Admin.renderStocks();
  if (document.getElementById('admin-commandes')) Admin.renderCommandes();
  if (document.getElementById('admin-clients')) Admin.renderClients();
  if (document.getElementById('admin-fournisseurs')) Admin.renderFournisseurs();
  if (window.lucide) lucide.createIcons();
});
