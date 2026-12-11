import { describe, expect, it, beforeEach } from 'vitest';
import { mockBackend } from './mockBackend';

const CUSTOMER = 'client@demo.test';
const PASSWORD = 'Demo1234!';

describe('mockBackend (fixtures de démonstration)', () => {
  beforeEach(() => mockBackend.__reset());

  it('authentifie un compte de démonstration', async () => {
    const auth = await mockBackend.login({ email: CUSTOMER, password: PASSWORD });
    expect(auth.user.role).toBe('CUSTOMER');
    expect(auth.access_token).toBeTruthy();
  });

  it('refuse un mot de passe invalide', async () => {
    await expect(mockBackend.login({ email: CUSTOMER, password: 'mauvais' })).rejects.toThrow();
  });

  it('exclut un produit hors stock des recommandations', async () => {
    const auth = await mockBackend.login({ email: CUSTOMER, password: PASSWORD });
    const result = await mockBackend.recommendations(auth.access_token, { limit: 50 });
    expect(result.items.length).toBeGreaterThan(0);
    result.items.forEach((item) => expect(item.eligible).toBe(true));
    expect(result.excluded.length).toBeGreaterThan(0);
  });

  it('refuse une commande dépassant le stock (409 INSUFFICIENT_STOCK)', async () => {
    const auth = await mockBackend.login({ email: CUSTOMER, password: PASSWORD });
    const product = await mockBackend.getProduct('00000000-0000-4000-8000-000000000101');
    await expect(
      mockBackend.createOrder(auth.access_token, [{ product_id: product.id, quantity: 9999 }]),
    ).rejects.toThrow(/stock/i);
  });

  it('annule une commande et restaure le stock une seule fois', async () => {
    const auth = await mockBackend.login({ email: CUSTOMER, password: PASSWORD });
    const product = await mockBackend.getProduct('00000000-0000-4000-8000-000000000101');
    const before = product.availability.quantity ?? 0;
    const order = await mockBackend.createOrder(auth.access_token, [{ product_id: product.id, quantity: 1 }]);
    const afterOrder = (await mockBackend.getProduct(product.id)).availability.quantity;
    expect(afterOrder).toBe(before - 1);
    await mockBackend.cancelOrder(auth.access_token, order.id);
    const afterCancel = (await mockBackend.getProduct(product.id)).availability.quantity;
    expect(afterCancel).toBe(before);
    await expect(mockBackend.cancelOrder(auth.access_token, order.id)).rejects.toThrow();
  });
});
