import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PageHeader } from '../../components/PageHeader';
import { Button, ButtonLink } from '../../components/Button';
import { EmptyState, FixtureNotice } from '../../components/States';
import { useCart } from '../../features/orders/CartContext';
import { useAuth } from '../../app/AuthContext';
import { useToast } from '../../components/Toast';
import { ordersService } from '../../services/orders';
import { ApiError } from '../../services/http';
import type { Order } from '../../types/api';
import { formatMoney } from '../../app/media';

export function CartPage() {
  const { lines, setQuantity, remove, clear, count } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { push } = useToast();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<Order | null>(null);

  const submit = async () => {
    if (!user) {
      navigate('/login?from=/cart');
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const created = await ordersService.create(lines.map((line) => ({ product_id: line.productId, quantity: line.quantity })));
      setOrder(created);
      clear();
      push('Commande enregistrée par le backend.', 'success');
    } catch (caught) {
      setError(caught instanceof ApiError ? caught.message : 'Impossible de créer la commande.');
    } finally {
      setSubmitting(false);
    }
  };

  if (order) {
    return (
      <div className="container-page max-w-2xl">
        <PageHeader eyebrow="Commande" title="Commande confirmée" breadcrumb={[{ label: 'Accueil', to: '/' }, { label: 'Panier' }]} />
        <div className="card">
          <p className="text-[13px] text-charbon/60">Identifiant renvoyé par le backend</p>
          <p className="mt-0.5 break-all font-mono text-[13px] text-vert">{order.id}</p>
          <p className="mt-3 text-[13px] text-charbon/60">Statut</p>
          <p className="font-semibold text-vert">{order.status}</p>
          <p className="mt-3 text-[13px] text-charbon/60">Total calculé par le serveur</p>
          <p className="font-display text-[22px] text-vert">{formatMoney(order.total)}</p>
          <ul className="mt-3 space-y-1.5 border-t border-sable pt-3">
            {order.items.map((item) => (
              <li key={item.product_id} className="flex justify-between gap-3 text-[13px]">
                <span className="min-w-0 truncate">
                  {item.product_name} × {item.quantity}
                </span>
                <span className="shrink-0 font-medium">{formatMoney(item.line_total)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap gap-2">
            <ButtonLink to="/customer/orders">Voir mes commandes</ButtonLink>
            <ButtonLink to="/shop" variant="secondary">
              Continuer mes achats
            </ButtonLink>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-page max-w-3xl">
      <PageHeader
        eyebrow="Panier"
        title="Votre panier"
        description="Le panier conserve les identifiants produits et les quantités. Aucun prix total n'y est calculé comme source de vérité."
        breadcrumb={[{ label: 'Accueil', to: '/' }, { label: 'Panier' }]}
      />
      <FixtureNotice />
      {lines.length === 0 ? (
        <div className="mt-4">
          <EmptyState
            title="Votre panier est vide"
            description="Ajoutez des produits depuis la boutique pour préparer une commande."
            action={<ButtonLink to="/shop">Explorer la boutique</ButtonLink>}
          />
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <ul className="space-y-2">
            {lines.map((line) => (
              <li key={line.productId} className="card flex flex-wrap items-center gap-3">
                <div className="min-w-0 flex-1">
                  <Link to={`/shop/products/${line.productId}`} className="text-[14.5px] font-semibold text-vert hover:text-vert2">
                    {line.name}
                  </Link>
                  <p className="text-[12px] text-charbon/55">Prix unitaire catalogue : {line.unitPriceLabel}</p>
                </div>
                <div className="flex items-center gap-1.5">
                  <label htmlFor={`q-${line.productId}`} className="sr-only">
                    Quantité pour {line.name}
                  </label>
                  <input
                    id={`q-${line.productId}`}
                    type="number"
                    min={1}
                    max={99}
                    value={line.quantity}
                    onChange={(event) => setQuantity(line.productId, Number(event.target.value))}
                    className="w-16 rounded-lg border border-sable bg-white px-2 py-1.5 text-[13px]"
                  />
                  <Button variant="danger" size="sm" onClick={() => remove(line.productId)}>
                    Retirer
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <div className="card flex flex-wrap items-center justify-between gap-3">
            <p className="text-[13px] text-charbon/65">
              {count} article{count > 1 ? 's' : ''} — total confirmé par le backend après validation.
            </p>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" onClick={clear}>
                Vider
              </Button>
              <Button onClick={submit} loading={submitting}>
                {user ? 'Valider la commande' : 'Se connecter pour commander'}
              </Button>
            </div>
          </div>
          {error && (
            <p role="alert" className="rounded-xl border border-[#7A2E27]/25 bg-[#7A2E27]/5 px-3 py-2 text-[12.5px] text-[#7A2E27]">
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
