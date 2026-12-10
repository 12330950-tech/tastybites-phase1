import { menuItems } from '../data/menuItems.js';

export const MAX_QUANTITY = 99;
export const ORDER_STAGES = [
  { label: 'Confirmed', detail: 'Your demo order has been received.' },
  { label: 'Preparing', detail: 'The kitchen preparation step is being demonstrated.' },
  { label: 'On the way', detail: 'The delivery step is being demonstrated.' },
  { label: 'Delivered', detail: 'Your demo order journey is complete.' },
];
export const emptyShop = () => ({ cart: [], order: null });

const catalog = new Map(menuItems.map((item) => [item.id, item]));

export function getCartLines(cart) {
  return cart.map(({ id, qty }) => ({ ...catalog.get(id), qty }));
}

export function getTotalCents(cart) {
  return getCartLines(cart).reduce(
    (total, item) => total + item.priceCents * item.qty,
    0,
  );
}

export function createOrder(cart, id) {
  const items = getCartLines(cart);
  if (items.length === 0) return null;
  return {
    id,
    status: 0,
    items,
    totalCents: getTotalCents(cart),
  };
}

// Cart changes use new arrays; prices come from the local menu.
export function shopReducer(state, action) {
  switch (action.type) {
    case 'add': {
      if (!catalog.has(action.id)) return state;
      const existing = state.cart.find((line) => line.id === action.id);
      if (existing?.qty >= MAX_QUANTITY) return state;
      const cart = existing
        ? state.cart.map((line) => (
          line.id === action.id ? { ...line, qty: line.qty + 1 } : line
        ))
        : [...state.cart, { id: action.id, qty: 1 }];
      return { ...state, cart };
    }
    case 'decrease':
      return {
        ...state,
        cart: state.cart.map((line) => (
          line.id === action.id ? { ...line, qty: line.qty - 1 } : line
        )).filter((line) => line.qty > 0),
      };
    case 'remove':
      return { ...state, cart: state.cart.filter((line) => line.id !== action.id) };
    case 'place': {
      const order = createOrder(state.cart, action.id);
      return order ? { ...state, cart: [], order } : state;
    }
    case 'advance':
      if (!state.order || state.order.status === ORDER_STAGES.length - 1) return state;
      return { ...state, order: { ...state.order, status: state.order.status + 1 } };
    default:
      return state;
  }
}
