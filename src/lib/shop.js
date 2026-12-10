import { menuItems } from '../data/menuItems.js';

export const STORAGE_KEY = 'tastybites.phase1.v1';
export const MAX_QUANTITY = 99;
export const ORDER_STAGES = [
  { label: 'Confirmed', detail: 'Your demo order has been received.' },
  { label: 'Preparing', detail: 'The kitchen preparation step is being demonstrated.' },
  { label: 'On the way', detail: 'The delivery step is being demonstrated.' },
  { label: 'Delivered', detail: 'Your demo order journey is complete.' },
];
export const emptyShop = () => ({ version: 1, cart: [], order: null });

const catalog = new Map(menuItems.map((item) => [item.id, item]));

// Treat browser storage as input: ignore unknown dishes and invalid quantities.
export function normalizeCart(value) {
  if (!Array.isArray(value)) return [];
  const quantities = new Map();
  for (const line of value) {
    if (!line || !catalog.has(line.id) || !Number.isInteger(line.qty) || line.qty < 1) continue;
    quantities.set(line.id, Math.min(MAX_QUANTITY, (quantities.get(line.id) || 0) + line.qty));
  }
  return [...quantities].map(([id, qty]) => ({ id, qty }));
}

export function getCartLines(cart) {
  return normalizeCart(cart).map(({ id, qty }) => ({ ...catalog.get(id), qty }));
}

export function getTotalCents(cart) {
  return getCartLines(cart).reduce((sum, item) => sum + item.priceCents * item.qty, 0);
}

export function createOrder(cart, id, createdAt) {
  const items = getCartLines(cart);
  if (items.length === 0) return null;
  return {
    id, createdAt, status: 0, items,
    totalCents: items.reduce((sum, item) => sum + item.priceCents * item.qty, 0),
  };
}

function restoreOrder(value) {
  if (!value || typeof value.id !== 'string' || !/^TB-[A-Z0-9-]{6,48}$/.test(value.id)) return null;
  if (!Number.isInteger(value.createdAt) || value.createdAt < 0 || value.createdAt > 8640000000000000) return null;
  if (!Number.isInteger(value.status) || value.status < 0 || value.status >= ORDER_STAGES.length) return null;
  const restored = createOrder(value.items, value.id, value.createdAt);
  return restored ? { ...restored, status: value.status } : null;
}

export function restoreShop(raw) {
  try {
    const value = JSON.parse(raw);
    if (!value || value.version !== 1) return emptyShop();
    return { version: 1, cart: normalizeCart(value.cart), order: restoreOrder(value.order) };
  } catch {
    return emptyShop();
  }
}

// Every action returns a new state; prices always come from the local catalog.
export function shopReducer(state, action) {
  switch (action.type) {
    case 'add': {
      if (!catalog.has(action.id)) return state;
      return { ...state, cart: normalizeCart([...state.cart, { id: action.id, qty: 1 }]) };
    }
    case 'decrease':
      return { ...state, cart: state.cart.map((line) => line.id === action.id ? { ...line, qty: line.qty - 1 } : line).filter((line) => line.qty > 0) };
    case 'remove':
      return { ...state, cart: state.cart.filter((line) => line.id !== action.id) };
    case 'clear':
      return { ...state, cart: [] };
    case 'place': {
      const order = createOrder(state.cart, action.id, action.createdAt);
      return order ? { ...state, cart: [], order } : state;
    }
    case 'advance':
      if (!state.order || state.order.status === ORDER_STAGES.length - 1) return state;
      return { ...state, order: { ...state.order, status: state.order.status + 1 } };
    default:
      return state;
  }
}
