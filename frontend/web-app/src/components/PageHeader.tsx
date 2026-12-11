import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  breadcrumb?: { label: string; to?: string }[];
}) {
  return (
    <header className="mb-6 sm:mb-8">
      {breadcrumb && breadcrumb.length > 0 && (
        <nav aria-label="Fil d'Ariane" className="mb-2 flex flex-wrap items-center gap-1.5 text-[12.5px] text-charbon/55">
          {breadcrumb.map((item, index) => (
            <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
              {index > 0 && <span aria-hidden="true">/</span>}
              {item.to ? (
                <Link to={item.to} className="hover:text-vert2">
                  {item.label}
                </Link>
              ) : (
                <span className="text-charbon/70">{item.label}</span>
              )}
            </span>
          ))}
        </nav>
      )}
      {eyebrow && <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-or">{eyebrow}</p>}
      <div className="mt-1 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <h1 className="text-[26px] leading-tight sm:text-[32px]">{title}</h1>
          {description && <p className="mt-1.5 text-[14.5px] leading-relaxed text-charbon/70">{description}</p>}
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </header>
  );
}
