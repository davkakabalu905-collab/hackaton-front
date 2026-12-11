import { Link } from 'react-router-dom';
import { DISCLAIMER } from '../app/constants';
import { LOGO } from '../app/media';

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-sable bg-vert text-ivoire/85">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <img src={LOGO} alt="" className="h-9 w-9 object-contain" />
            <span className="font-display text-lg text-ivoire">AfroBeautyTwin-AI</span>
          </div>
          <p className="mt-3 max-w-xs text-[12.5px] leading-relaxed text-ivoire/70">{DISCLAIMER}</p>
        </div>
        <div>
          <h4 className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-or">Plateforme</h4>
          <ul className="space-y-1.5 text-[13.5px]">
            <li><Link to="/shop" className="hover:text-white">Boutique</Link></li>
            <li><Link to="/customer/twin" className="hover:text-white">Jumeau client</Link></li>
            <li><Link to="/customer/recommendations" className="hover:text-white">Recommandations</Link></li>
            <li><Link to="/admin/twins" className="hover:text-white">Les trois jumeaux</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-or">Le salon</h4>
          <ul className="space-y-1.5 text-[13.5px]">
            <li><Link to="/about" className="hover:text-white">À propos</Link></li>
            <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link to="/register" className="hover:text-white">Créer un compte</Link></li>
            <li><Link to="/login" className="hover:text-white">Se connecter</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-or">Transparence</h4>
          <p className="text-[12.5px] leading-relaxed text-ivoire/70">
            Les scores et explications proviennent exclusivement du backend. Aucun diagnostic médical n'est posé.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-1 py-4 text-[12px] text-ivoire/60 sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 AfroBeautyTwin-AI — Hackathon J2I 2026</span>
          <span>Frontend React + TypeScript · API FastAPI /api/v1</span>
        </div>
      </div>
    </footer>
  );
}
