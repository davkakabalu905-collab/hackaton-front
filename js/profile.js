/* ============================================================
   AfroBeautyTwin-AI — Profil beauté intelligent (questionnaire progressif)
   ============================================================ */

const QUESTIONS = [
  { key: 'typeCheveux', titre: 'Quel est votre type de cheveux ?', sous: 'Déclaré par vos soins — aucun diagnostic n\'est réalisé.', options: ['Crépus', 'Bouclés', 'Frisés', 'Tressés / tissés', 'Raides ou lisses'] },
  { key: 'caractCheveux', titre: 'Quelles caractéristiques capillaires décrivez-vous ?', sous: 'Plusieurs réponses possibles.', multi: true, options: ['Cheveux secs', 'Cuir chevelu sensible', 'Cassant', 'Perte de volume', 'Pellicules', 'Aucune en particulier'] },
  { key: 'typePeau', titre: 'Comment décririez-vous votre peau ?', sous: 'Déclaration personnelle, sans valeur médicale.', options: ['Sèche', 'Mixte', 'Grasse', 'Normale', 'Sensible'] },
  { key: 'preferences', titre: 'Vos préférences de soins', sous: 'Plusieurs réponses possibles.', multi: true, options: ['Produits 100 % naturels', 'Textures légères', 'Textures riches', 'Sans parfum ajouté', 'Produits d\'artisans africains'] },
  { key: 'sensibilites', titre: 'Avez-vous des sensibilités déclarées ?', sous: 'Allergies ou intolérances que vous souhaitez signaler.', multi: true, options: ['Fragrances', 'Huile de coco', 'Protéines de blé', 'Aucune connue'] },
  { key: 'habitudes', titre: 'Vos habitudes de soins actuelles', options: ['Routine simple (3 produits ou moins)', 'Routine complète', 'Occasionnelle', 'Je débute'] },
  { key: 'objectifs', titre: 'Quel est votre objectif cosmétique principal ?', options: ['Hydratation', 'Nutrition', 'Éclat', 'Pousse', 'Purification', 'Anti-âge'] }
];

let profil = {}, etape = 0;

function renderEtape() {
  const q = QUESTIONS[etape];
  const c = document.getElementById('wizard-content');
  c.innerHTML = `
    <div class="wizard-progress"><span>Étape ${etape + 1} sur ${QUESTIONS.length + 1}</span>
      <div class="wizard-track"><span style="width:${((etape + 1) / (QUESTIONS.length + 1)) * 100}%"></span></div>
    </div>
    <h2>${q.titre}</h2><p class="wizard-sous">${q.sous || ''}</p>
    <div class="wizard-options">
      ${q.options.map((o, i) => `
        <label class="option-chip ${q.multi ? 'multi' : ''}">
          <input type="${q.multi ? 'checkbox' : 'radio'}" name="opt" value="${o}">
          <span>${o}</span>
        </label>`).join('')}
    </div>`;
  document.getElementById('wizard-back').style.visibility = etape > 0 ? 'visible' : 'hidden';
  document.getElementById('wizard-next').textContent = etape === QUESTIONS.length - 1 ? 'Voir mon profil' : 'Continuer';
  if (window.lucide) lucide.createIcons();
}

function collecteEtape() {
  const q = QUESTIONS[etape];
  const checked = [...document.querySelectorAll('#wizard-content input:checked')].map(i => i.value);
  if (!q.multi && !checked.length) { toast('Veuillez sélectionner une réponse.', 'error'); return false; }
  profil[q.key] = q.multi ? checked : checked[0];
  return true;
}

document.addEventListener('DOMContentLoaded', () => {
  const wizard = document.getElementById('beauty-wizard');
  if (!wizard) return;

  renderEtape();
  document.getElementById('wizard-next').addEventListener('click', () => {
    if (!collecteEtape()) return;
    if (etape < QUESTIONS.length - 1) { etape++; renderEtape(); }
    else { etape++; renderConsentement(); }
  });
  document.getElementById('wizard-back').addEventListener('click', () => {
    if (etape > 0) { etape--; renderEtape(); }
  });

  function renderConsentement() {
    const c = document.getElementById('wizard-content');
    c.innerHTML = `
      <div class="wizard-progress"><span>Dernière étape</span><div class="wizard-track"><span style="width:100%"></span></div></div>
      <h2>Photos facultatives & consentement</h2>
      <p class="wizard-sous">Vous pouvez partager une photographie pour affiner votre profil. C'est entièrement facultatif.</p>
      <label class="auth-check"><input type="checkbox" id="photo-consent">
        <span>J'accepte, de façon révocable à tout moment, que mes photographies facultatives soient utilisées pour enrichir mon profil beauté. Sans mon accord, aucune photo n'est utilisée.</span>
      </label>
      <input type="file" id="photo-input" accept="image/*" style="margin-top:10px;font-size:13.5px">
      <div class="disclaimer" style="margin-top:16px"><i data-lucide="info" width="18"></i>
        <span>AfroBeautyTwin-AI aide à choisir des produits cosmétiques. La plateforme ne pose aucun diagnostic médical et ne propose aucun traitement.</span></div>`;
    document.getElementById('wizard-next').textContent = 'Générer mon profil';
    if (window.lucide) lucide.createIcons();
    document.getElementById('wizard-next').onclick = () => {
      profil.consentementPhoto = document.getElementById('photo-consent').checked;
      API.saveProfile(profil).then(() => { location.hash = '#resume'; afficherResume(); });
    };
  }

  function afficherResume() {
    document.getElementById('beauty-wizard').style.display = 'none';
    const r = document.getElementById('profil-resume');
    r.style.display = 'block';
    r.innerHTML = `
      <div class="profil-hero">
        <img src="assets/images/customers/cliente-1.png" alt="Avatar profil" class="profil-avatar">
        <div><span class="tag tag-or">Profil beauté intelligent</span>
        <h2>Votre profil personnalisé</h2>
        <p>Construit à partir de vos déclarations. Il évoluera avec vos retours d'expérience.</p></div>
      </div>
      <div class="profil-grid">
        ${[['Type de cheveux', profil.typeCheveux], ['Caractéristiques capillaires', (profil.caractCheveux || []).join(', ') || '—'],
           ['Type de peau', profil.typePeau], ['Préférences', (profil.preferences || []).join(', ') || '—'],
           ['Sensibilités déclarées', (profil.sensibilites || []).join(', ') || '—'], ['Habitudes de soins', profil.habitudes],
           ['Objectif principal', profil.objectifs], ['Photos', profil.consentementPhoto ? 'Consentement donné (facultatif)' : 'Aucune photo partagée']]
          .map(([k, v]) => `<div class="profil-item"><h4>${k}</h4><p>${v}</p></div>`).join('')}
      </div>
      <div class="profil-ctas">
        <a href="recommandations.html" class="btn btn-or">Voir mes recommandations IA →</a>
        <button class="btn btn-contour-vert" id="reset-profil">Refaire le questionnaire</button>
      </div>`;
    document.getElementById('reset-profil').onclick = () => { Store.remove('profil'); location.reload(); };
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Si un profil existe déjà, l'afficher directement
  API.getProfile().then(p => { if (p) { profil = p; etape = QUESTIONS.length + 1; afficherResume(); } });
});
