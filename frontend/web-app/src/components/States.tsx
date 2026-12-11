import type { ReactNode } from 'react';
import { Button } from './Button';

export function LoadingState({ label = 'Chargement…', rows = 3 }: { label?: string; rows?: number }) {
  return (
    <div role="status" aria-live="polite" className="space-y-3">
      <span className="sr-only">{label}</span>
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-xl border border-sable/70 bg-white/70" />
      ))}
      <p className="text-xs text-charbon/50">{label}</p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-dashed border-sable bg-white/60 px-5 py-10 text-center">
      <h3 className="text-lg font-semibold">{title}</h3>
      {description && <p className="mx-auto mt-1.5 max-w-md text-sm text-charbon/65">{description}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export function ErrorState({
  message,
  onRetry,
  title = 'Une erreur est survenue',
}: {
  message: string;
  onRetry?: () => void;
  title?: string;
}) {
  return (
    <div role="alert" className="rounded-2xl border border-[#7A2E27]/25 bg-[#7A2E27]/5 px-5 py-6">
      <h3 className="text-base font-semibold text-[#7A2E27]">{title}</h3>
      <p className="mt-1.5 text-sm text-charbon/75">{message}</p>
      {onRetry && (
        <div className="mt-4">
          <Button variant="secondary" size="sm" onClick={onRetry}>
            Réessayer
          </Button>
        </div>
      )}
    </div>
  );
}

export function FixtureNotice() {
  return (
    <p className="rounded-xl border border-or/40 bg-or/10 px-3 py-2 text-[12.5px] leading-relaxed text-[#7A6528]">
      <strong className="font-semibold">Mode démonstration.</strong> Les données affichées proviennent de fixtures locales, pas du
      backend FastAPI. Aucune donnée n'est réelle.
    </p>
  );
}
