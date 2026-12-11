export function Pagination({
  total,
  limit,
  offset,
  onChange,
}: {
  total: number;
  limit: number;
  offset: number;
  onChange: (offset: number) => void;
}) {
  if (total <= limit) return null;
  const page = Math.floor(offset / limit) + 1;
  const pages = Math.max(1, Math.ceil(total / limit));
  return (
    <nav className="mt-6 flex items-center justify-between gap-3" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onChange(Math.max(0, offset - limit))}
        disabled={offset === 0}
        className="rounded-lg border border-sable bg-white px-3 py-1.5 text-[13px] font-semibold text-vert disabled:opacity-40"
      >
        Précédent
      </button>
      <p className="text-[13px] text-charbon/65" aria-live="polite">
        Page {page} / {pages}
      </p>
      <button
        type="button"
        onClick={() => onChange(offset + limit)}
        disabled={offset + limit >= total}
        className="rounded-lg border border-sable bg-white px-3 py-1.5 text-[13px] font-semibold text-vert disabled:opacity-40"
      >
        Suivant
      </button>
    </nav>
  );
}
