import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { LOGO, HERO_IMAGE } from '../../app/media';

export function AuthShell({ title, subtitle, children, footer }: { title: string; subtitle: string; children: ReactNode; footer: ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col justify-center px-5 py-10 sm:px-10">
        <div className="mx-auto w-full max-w-sm">
          <Link to="/" className="mb-7 flex items-center gap-2">
            <img src={LOGO} alt="" className="h-9 w-9 object-contain" />
            <span className="font-display text-[16px] font-semibold text-vert">AfroBeautyTwin-AI</span>
          </Link>
          <h1 className="text-[26px] leading-tight sm:text-[30px]">{title}</h1>
          <p className="mt-1.5 text-[13.5px] leading-relaxed text-charbon/70">{subtitle}</p>
          <div className="mt-6">{children}</div>
          <div className="mt-5 text-[13px] text-charbon/65">{footer}</div>
        </div>
      </div>
      <div className="relative hidden lg:block">
        <img src={HERO_IMAGE} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-vert/85 via-vert/35 to-transparent" />
        <blockquote className="absolute bottom-8 left-8 right-8 font-display text-[20px] leading-snug text-ivoire">
          « Trois jumeaux numériques pour une beauté choisie, jamais devinée. »
          <footer className="mt-2 font-sans text-[12px] uppercase tracking-[0.16em] text-or">AfroBeautyTwin-AI</footer>
        </blockquote>
      </div>
    </div>
  );
}
