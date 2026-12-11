import { useId } from 'react';
import { SearchBar } from '../../components/SearchBar';
import { Select } from '../../components/Select';
import { Badge } from '../../components/Badge';
import { CATEGORY_OPTIONS, humanize } from '../../app/constants';
import type { SortKey } from './shopFilters';

export interface ShopFilterState {
  search: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  inStockOnly: boolean;
  sort: SortKey;
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'default', label: 'Pertinence' },
  { value: 'price_asc', label: 'Prix croissant' },
  { value: 'price_desc', label: 'Prix décroissant' },
  { value: 'name_asc', label: 'Nom (A → Z)' },
];

export function ShopToolbar({
  state,
  onChange,
  onReset,
  categories,
  resultCount,
  showStockFilter,
}: {
  state: ShopFilterState;
  onChange: (patch: Partial<ShopFilterState>) => void;
  onReset: () => void;
  categories: { value: string; label: string }[];
  resultCount: number;
  showStockFilter: boolean;
}) {
  const stockId = useId();

  return (
    <div className="space-y-2.5">
      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_auto]">
        <SearchBar value={state.search} onChange={(value) => onChange({ search: value })} />
        <Select
          label="Catégorie"
          hideLabel
          value={state.category}
          onChange={(event) => onChange({ category: event.target.value })}
          options={[{ value: '', label: 'Toutes les catégories' }, ...(categories.length > 0 ? categories : CATEGORY_OPTIONS)]}
        />
        <div className="flex gap-2">
          <div className="min-w-0 flex-1">
            <Select
              label="Trier"
              hideLabel
              value={state.sort}
              onChange={(event) => onChange({ sort: event.target.value as SortKey })}
              options={SORT_OPTIONS}
            />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex items-center gap-1.5">
          <label htmlFor={`${stockId}-min`} className="text-[12px] text-charbon/60">
            Prix min
          </label>
          <input
            id={`${stockId}-min`}
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            value={state.minPrice}
            onChange={(event) => onChange({ minPrice: event.target.value })}
            className="w-[74px] rounded-lg border border-sable bg-white px-2 py-1.5 text-[12.5px]"
          />
          <label htmlFor={`${stockId}-max`} className="text-[12px] text-charbon/60">
            max
          </label>
          <input
            id={`${stockId}-max`}
            type="number"
            min="0"
            step="1"
            inputMode="decimal"
            value={state.maxPrice}
            onChange={(event) => onChange({ maxPrice: event.target.value })}
            className="w-[74px] rounded-lg border border-sable bg-white px-2 py-1.5 text-[12.5px]"
          />
        </div>
        {showStockFilter && (
          <label htmlFor={`${stockId}-stock`} className="flex items-center gap-1.5 rounded-lg border border-sable bg-white px-2 py-1.5 text-[12.5px] font-medium text-vert">
            <input
              id={`${stockId}-stock`}
              type="checkbox"
              checked={state.inStockOnly}
              onChange={(event) => onChange({ inStockOnly: event.target.checked })}
              className="h-3.5 w-3.5 accent-vert"
            />
            Disponibles uniquement
          </label>
        )}
        <button type="button" onClick={onReset} className="rounded-lg px-2 py-1.5 text-[12.5px] font-semibold text-vert2 underline decoration-or decoration-2 underline-offset-2">
          Réinitialiser
        </button>
        <span className="ml-auto text-[12.5px] text-charbon/60" aria-live="polite">
          {resultCount} produit{resultCount > 1 ? 's' : ''}
        </span>
      </div>

      <ActiveChips state={state} onChange={onChange} />
    </div>
  );
}

function ActiveChips({ state, onChange }: { state: ShopFilterState; onChange: (patch: Partial<ShopFilterState>) => void }) {
  const chips: { key: string; label: string; clear: Partial<ShopFilterState> }[] = [];
  if (state.search.trim()) chips.push({ key: 'q', label: `« ${state.search.trim()} »`, clear: { search: '' } });
  if (state.category) chips.push({ key: 'cat', label: humanize(state.category), clear: { category: '' } });
  if (state.minPrice) chips.push({ key: 'min', label: `≥ ${state.minPrice}`, clear: { minPrice: '' } });
  if (state.maxPrice) chips.push({ key: 'max', label: `≤ ${state.maxPrice}`, clear: { maxPrice: '' } });
  if (state.inStockOnly) chips.push({ key: 'stock', label: 'Disponibles', clear: { inStockOnly: false } });
  if (state.sort !== 'default') {
    const label = SORT_OPTIONS.find((option) => option.value === state.sort)?.label ?? state.sort;
    chips.push({ key: 'sort', label, clear: { sort: 'default' } });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5">
      {chips.map((chip) => (
        <button key={chip.key} type="button" onClick={() => onChange(chip.clear)} className="group">
          <Badge tone="gold">
            {chip.label}
            <span aria-hidden="true" className="ml-0.5 text-vert/60 group-hover:text-[#7A2E27]">
              ×
            </span>
            <span className="sr-only">Retirer le filtre</span>
          </Badge>
        </button>
      ))}
    </div>
  );
}
