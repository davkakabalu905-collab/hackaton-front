import { describe, expect, it, beforeEach } from 'vitest';
import { render, screen, act, waitFor } from '@testing-library/react';
import { CartProvider, useCart } from './CartContext';
import type { Product } from '../../types/api';

const PRODUCT: Product = {
  id: 'p-1',
  name: 'Beurre de Karité',
  brand: null,
  category: 'oils_butters',
  description: null,
  ingredients: [],
  intended_use: [],
  evidence: [],
  warnings: [],
  price: { amount: '24.90', currency: 'EUR' },
  availability: { in_stock: true, quantity: 8 },
  updated_at: '2026-12-10T10:00:00Z',
};

const LINE = { productId: PRODUCT.id, name: PRODUCT.name, unitPriceLabel: PRODUCT.price.amount };

function Probe() {
  const { lines, count, add, remove, clear } = useCart();
  return (
    <div>
      <p data-testid="count">{count}</p>
      <p data-testid="lines">{lines.length}</p>
      <button onClick={() => add(LINE, 2)}>add</button>
      <button onClick={() => add(LINE, 1)}>add-again</button>
      <button onClick={() => remove(PRODUCT.id)}>remove</button>
      <button onClick={clear}>clear</button>
    </div>
  );
}

const renderProbe = () =>
  render(
    <CartProvider>
      <Probe />
    </CartProvider>,
  );

describe('panier', () => {
  beforeEach(() => window.localStorage.clear());

  it('ajoute une ligne et cumule les quantités', () => {
    renderProbe();
    act(() => screen.getByText('add').click());
    expect(screen.getByTestId('lines').textContent).toBe('1');
    expect(screen.getByTestId('count').textContent).toBe('2');
    act(() => screen.getByText('add-again').click());
    expect(screen.getByTestId('count').textContent).toBe('3');
  });

  it('vide le panier', () => {
    renderProbe();
    act(() => screen.getByText('add').click());
    expect(screen.getByTestId('count').textContent).toBe('2');
    act(() => screen.getByText('clear').click());
    return waitFor(() => expect(screen.getByTestId('lines').textContent).toBe('0'));
  });
});
