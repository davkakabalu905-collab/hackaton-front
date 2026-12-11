import { Link } from 'react-router-dom';
import type { Product } from '../types/api';
import { formatMoney, productImage } from '../app/media';
import { CATEGORY_LABELS } from '../app/constants';
import { Badge } from './Badge';

export function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd?: (product: Product) => void;
}) {
  const inStock = product.availability.in_stock;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-sable/80 bg-white shadow-soft">
      <Link to={`/shop/products/${product.id}`} className="block overflow-hidden bg-ivoire">
        <img
          src={productImage(product.name, product.category)}
          alt={product.name}
          loading="lazy"
          className="h-44 w-full object-cover transition duration-500 group-hover:scale-[1.03] sm:h-48"
        />
      </Link>
      <div className="flex flex-1 flex-col p-3.5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-vert2/70">
            {CATEGORY_LABELS[product.category] ?? product.category}
          </span>
          <Badge tone={inStock ? 'green' : 'muted'}>{inStock ? 'En stock' : 'Indisponible'}</Badge>
        </div>
        <h3 className="text-[15.5px] font-semibold leading-snug">
          <Link to={`/shop/products/${product.id}`} className="hover:text-vert2">
            {product.name}
          </Link>
        </h3>
        {product.brand && <p className="mt-0.5 text-xs text-charbon/55">{product.brand}</p>}
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <span className="font-display text-lg text-vert">{formatMoney(product.price)}</span>
          <button
            type="button"
            onClick={() => onAdd?.(product)}
            disabled={!inStock}
            className="rounded-lg border border-vert/20 px-3 py-1.5 text-[12.5px] font-semibold text-vert transition hover:border-or hover:text-vert2 disabled:cursor-not-allowed disabled:opacity-40"
            aria-label={`Ajouter ${product.name} au panier`}
          >
            Ajouter
          </button>
        </div>
      </div>
    </article>
  );
}
