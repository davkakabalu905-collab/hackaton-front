/* ============================================================
   AfroBeautyTwin-AI — Moteur de recommandations (simulation front-end)
   R(c, p) = w1·M(c,p) + w2·E(p) + w3·U(c,p),  p ∈ {eligibles}
   - M : compatibilité profil / produit (capillaire, cutané, objectif)
   - E : qualité des preuves disponibles
   - U : adéquation aux préférences
   Les poids sont configurables ; les incompatibilités connues et les
   ruptures de stock rendent le produit non éligible.
   ============================================================ */

const Reco = (() => {
  let poids = { M: 0.5, E: 0.3, U: 0.2 };

  // Compatibilité M : normalisée entre 0 et 1
  function compatibilite(profil, p) {
    let m = 0, n = 0;
    const cap = COMPATIBILITES.cheveux;
    const cut = COMPATIBILITES.peau;
    const obj = COMPATIBILITES.objectifs;
    const mapCheveux = { 'Crépus': 'crépus', 'Bouclés': 'bouclés', 'Frisés': 'frisés', 'Tressés / tissés': 'tressés', 'Raides ou lisses': 'secs' };
    const mapPeau = { 'Sèche': 'sèche', 'Mixte': 'mixte', 'Grasse': 'grasse', 'Normale': 'normale', 'Sensible': 'sensible' };

    const tch = mapCheveux[profil.typeCheveux];
    if (tch && cap[tch]) { m += cap[tch].includes(p.id) ? 1 : 0; n++; }
    const tp = mapPeau[profil.typePeau];
    if (tp && cut[tp]) { m += cut[tp].includes(p.id) ? 1 : 0; n++; }
    const objMap = { 'Hydratation': 'hydratation', 'Nutrition': 'nutrition', 'Éclat': 'éclat', 'Pousse': 'pousse', 'Purification': 'purification', 'Anti-âge': 'anti-âge' };
    const ob = objMap[profil.objectifs];
    if (ob && obj[ob]) { m += obj[ob].includes(p.id) ? 1 : 0; n++; }

    // Pénalités pour sensibilités déclarées
    const sens = profil.sensibilites || [];
    if (sens.includes('Huile de coco') && p.ingredients.some(i => /coco/i.test(i))) return { M: -1, raison: 'Incompatible : contient de l\'huile de coco (sensibilité déclarée).' };
    if (sens.includes('Protéines de blé') && p.ingredients.some(i => /blé/i.test(i))) return { M: -1, raison: 'Incompatible : contient des protéines de blé (sensibilité déclarée).' };
    if (sens.includes('Fragrances') && /parfum/i.test(p.nom)) return { M: -1, raison: 'Incompatible : parfumé (préférence sans parfum).' };

    return { M: n ? m / n : 0.3 };
  }

  // Adéquation aux préférences U
  function adequation(profil, p) {
    let u = 0.4;
    const prefs = profil.preferences || [];
    if (prefs.includes('Produits 100 % naturels') && p.categorie !== 'accessoires') u += 0.2;
    if (prefs.includes('Textures légères') && /brume|gel|sérum|huile/i.test(p.nom)) u += 0.2;
    if (prefs.includes('Textures riches') && /beurre|crème|masque/i.test(p.nom)) u += 0.2;
    if (prefs.includes("Produits d'artisans africains") && /burkina|sénégal|ghana|bénin|cameroun|côte/i.test(p.origine || '')) u += 0.2;
    if (prefs.includes('Sans parfum ajouté') && !/brume/i.test(p.nom)) u += 0.1;
    return Math.min(u, 1);
  }

  function score(profil, p) {
    const { M } = compatibilite(profil, p);
    if (M === -1) return null; // non éligible
    const E = (p.preuves?.score || 40) / 100;
    const U = adequation(profil, p);
    return { R: poids.M * M + poids.E * E + poids.U * U, M, E, U };
  }

  function raisons(profil, p) {
    const r = [];
    const tch = { 'Crépus': 'crépus', 'Bouclés': 'bouclés', 'Frisés': 'frisés', 'Tressés / tissés': 'tressés' }[profil.typeCheveux];
    if (tch && COMPATIBILITES.cheveux[tch]?.includes(p.id)) r.push(`Adapté aux cheveux ${tch} (profil déclaré).`);
    const tp = { 'Sèche': 'sèche', 'Mixte': 'mixte', 'Grasse': 'grasse', 'Normale': 'normale', 'Sensible': 'sensible' }[profil.typePeau];
    if (tp && COMPATIBILITES.peau[tp]?.includes(p.id)) r.push(`Compatible avec une peau ${tp}.`);
    const ob = { 'Hydratation': 'hydratation', 'Nutrition': 'nutrition', 'Éclat': 'éclat', 'Pousse': 'pousse', 'Purification': 'purification', 'Anti-âge': 'anti-âge' }[profil.objectifs];
    if (ob && COMPATIBILITES.objectifs[ob]?.includes(p.id)) r.push(`Cible votre objectif : ${profil.objectifs.toLowerCase()}.`);
    if (p.preuves.score >= 70) r.push('Ingrédients bien documentés par des études.');
    else if (p.preuves.score >= 55) r.push('Données scientifiques partielles : à considérer avec recul.');
    else r.push("Fondé principalement sur des usages traditionnels — preuves cliniques limitées.");
    (profil.preferences || []).forEach(pref => { if (pref === 'Produits 100 % naturels' && p.categorie !== 'accessoires') r.push('Correspond à votre préférence pour le naturel.'); });
    return r;
  }

  return {
    calculer(profil) {
      return DATA.products
        .map(p => ({ produit: p, s: score(profil, p) }))
        .filter(x => x.s !== null)
        .map(x => ({
          produit: x.produit,
          score: x.s.R,
          compat: x.s.M,
          raisons: raisons(profil, x.produit),
          inconnus: x.produit.preuves.score < 55
            ? ["Les preuves d'efficacité de certains ingrédients reposent sur la tradition, non sur des essais cliniques.",
               "La réaction individuelle ne peut être garantie : effectuez un test préalable."]
            : ["La réaction individuelle ne peut être garantie : effectuez un test préalable."]
        }))
        .sort((a, b) => b.score - a.score);
    },
    poids
  };
})();

/* Page recommandations */
document.addEventListener('DOMContentLoaded', async () => {
  const cont = document.getElementById('reco-list');
  if (!cont) return;
  const profil = await API.getProfile();

  if (!profil) {
    document.getElementById('reco-content').style.display = 'none';
    document.getElementById('reco-empty').style.display = 'block';
    if (window.lucide) lucide.createIcons();
    return;
  }
  document.getElementById('reco-empty').style.display = 'none';

  const resultats = Reco.calculer(profil);
  document.getElementById('reco-profil-recap').textContent =
    `Cheveux ${profil.typeCheveux.toLowerCase()} · Peau ${profil.typePeau.toLowerCase()} · Objectif : ${profil.objectifs}`;

  cont.innerHTML = resultats.slice(0, 6).map((r, i) => `
    <article class="reco-card ${i === 0 ? 'top' : ''}">
      ${i === 0 ? '<span class="reco-flag"><i data-lucide="sparkles" width="14"></i> Meilleure compatibilité</span>' : ''}
      <img src="${r.produit.image}" alt="${r.produit.nom}" class="reco-img">
      <div class="reco-body">
        <div class="reco-score-row">
          <h3>${r.produit.nom}</h3>
          <span class="compat-badge">${Math.round(r.score * 100)} % de compatibilité</span>
        </div>
        <div class="compat-meter"><span style="width:${r.score * 100}%"></span></div>
        <p class="reco-desc">${r.produit.description}</p>
        <div class="reco-raisons">
          <h4><i data-lucide="list-checks" width="16"></i> Pourquoi cette recommandation ?</h4>
          <ul>${r.raisons.map(x => `<li><i data-lucide="check" width="14"></i> ${x}</li>`).join('')}</ul>
        </div>
        <div class="reco-unknown">
          <h4><i data-lucide="help-circle" width="16"></i> Informations inconnues ou non vérifiées</h4>
          <ul>${r.inconnus.map(x => `<li><i data-lucide="alert-triangle" width="14"></i> ${x}</li>`).join('')}</ul>
        </div>
        <div class="reco-foot">
          <div>
            <strong class="card-price">${formatEuro(r.produit.prix)}</strong>
            ${stockLabel(r.produit)}
          </div>
          <div style="display:flex;gap:10px">
            <a href="produit.html?id=${r.produit.id}" class="btn btn-contour-vert" style="padding:10px 20px">Voir la fiche</a>
            <button class="btn btn-or reco-add" data-id="${r.produit.id}" ${r.produit.stock <= 0 ? 'disabled' : ''}>
              <i data-lucide="shopping-cart" width="16"></i> Ajouter
            </button>
          </div>
        </div>
      </div>
    </article>`).join('');

  cont.querySelectorAll('.reco-add').forEach(b => b.addEventListener('click', () => {
    Cart.add(b.dataset.id, 1);
    toast('Produit recommandé ajouté au panier.', 'success');
  }));

  // Curseurs de poids (transparence de l'algorithme)
  ['M', 'E', 'U'].forEach(k => {
    const input = document.getElementById(`poids-${k}`);
    const label = document.getElementById(`poids-${k}-val`);
    input.addEventListener('input', () => {
      Reco.poids[k] = +input.value / 100;
      label.textContent = input.value + ' %';
      const nouveau = Reco.calculer(profil);
      // re-trie simple : recharge les 3 premières cartes
      const cartes = cont.querySelectorAll('.reco-card');
      nouveau.slice(0, cartes.length).forEach((r, i) => {
        if (!cartes[i]) return;
        cartes[i].querySelector('.compat-badge').textContent = Math.round(r.score * 100) + ' % de compatibilité';
        cartes[i].querySelector('.compat-meter span').style.width = (r.score * 100) + '%';
      });
    });
  });

  if (window.lucide) lucide.createIcons();
});
