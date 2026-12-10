import test from 'node:test';
import assert from 'node:assert/strict';
import { emptyShop, getCartLines, getTotalCents, MAX_QUANTITY, normalizeCart, restoreShop, shopReducer } from '../src/lib/shop.js';

test('cart totals use exact cents, including quantities', () => {
  const cart = [{ id: 1, qty: 2 }, { id: 6, qty: 1 }];
  assert.equal(getTotalCents(cart), 2097);
  assert.equal(getCartLines(cart).length, 2);
});

test('adding the same dish merges lines and decreasing the last unit removes it', () => {
  let state = shopReducer(emptyShop(), { type: 'add', id: 4 });
  state = shopReducer(state, { type: 'add', id: 4 });
  assert.deepEqual(state.cart, [{ id: 4, qty: 2 }]);
  state = shopReducer(state, { type: 'decrease', id: 4 });
  state = shopReducer(state, { type: 'decrease', id: 4 });
  assert.deepEqual(state.cart, []);
});

test('storage input rejects unknown dishes and invalid quantities and caps duplicates', () => {
  const value = [null, { id: 999, qty: 1 }, { id: 1, qty: -2 }, { id: 2, qty: 1.5 }, { id: 3, qty: '4' }, { id: 4, qty: 98 }, { id: 4, qty: 5 }];
  assert.deepEqual(normalizeCart(value), [{ id: 4, qty: MAX_QUANTITY }]);
});

test('placing an empty order has no effect', () => {
  const state = emptyShop();
  assert.equal(shopReducer(state, { type: 'place', id: 'TB-EXAMPLE-01', createdAt: 1700000000000 }), state);
});

test('placing an order captures the menu snapshot and clears the cart', () => {
  const before = { ...emptyShop(), cart: [{ id: 1, qty: 2 }, { id: 6, qty: 1 }] };
  const after = shopReducer(before, { type: 'place', id: 'TB-EXAMPLE-01', createdAt: 1700000000000 });
  assert.deepEqual(after.cart, []);
  assert.equal(after.order.totalCents, 2097);
  assert.equal(after.order.status, 0);
  assert.equal(after.order.items[0].name, 'Classic Burger');
  assert.deepEqual(before.cart, [{ id: 1, qty: 2 }, { id: 6, qty: 1 }]);
});

test('tracking advances one step and stops at Delivered', () => {
  let state = shopReducer({ ...emptyShop(), cart: [{ id: 2, qty: 1 }] }, { type: 'place', id: 'TB-EXAMPLE-01', createdAt: 1700000000000 });
  for (let i = 0; i < 8; i += 1) state = shopReducer(state, { type: 'advance' });
  assert.equal(state.order.status, 3);
});

test('cart and latest order survive a storage round trip', () => {
  let state = shopReducer({ ...emptyShop(), cart: [{ id: 5, qty: 2 }] }, { type: 'place', id: 'TB-EXAMPLE-01', createdAt: 1700000000000 });
  state = shopReducer(state, { type: 'advance' });
  state = shopReducer(state, { type: 'add', id: 3 });
  assert.deepEqual(restoreShop(JSON.stringify(state)), state);
});

test('malformed storage and unsupported versions recover to an empty session', () => {
  for (const value of [null, '{broken', 'null', '42', '{"version":99}', '[]']) {
    assert.deepEqual(restoreShop(value), emptyShop());
  }
});

test('restoration ignores a tampered price and an invalid status', () => {
  const base = shopReducer({ ...emptyShop(), cart: [{ id: 1, qty: 1 }] }, { type: 'place', id: 'TB-EXAMPLE-01', createdAt: 1700000000000 });
  base.order.items[0].priceCents = -100;
  base.order.totalCents = -100;
  assert.equal(restoreShop(JSON.stringify(base)).order.totalCents, 899);
  base.order.status = 99;
  assert.equal(restoreShop(JSON.stringify(base)).order, null);
});

test('removing a line and clearing a cart do not erase the last order', () => {
  let state = shopReducer({ ...emptyShop(), cart: [{ id: 1, qty: 1 }] }, { type: 'place', id: 'TB-EXAMPLE-01', createdAt: 1700000000000 });
  state = shopReducer(state, { type: 'add', id: 2 });
  state = shopReducer(state, { type: 'remove', id: 2 });
  state = shopReducer(state, { type: 'clear' });
  assert.deepEqual(state.cart, []);
  assert.equal(state.order.id, 'TB-EXAMPLE-01');
});
