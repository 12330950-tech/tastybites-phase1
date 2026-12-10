import { createContext, useContext, useReducer } from 'react';
import { emptyShop, getCartLines, getTotalCents, shopReducer } from '../lib/shop';

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  // The cart and current demo order live only in this React session.
  const [state, dispatch] = useReducer(shopReducer, undefined, emptyShop);

  const lines = getCartLines(state.cart);
  const itemCount = lines.reduce((sum, item) => sum + item.qty, 0);

  function placeOrder() {
    if (state.cart.length === 0) return null;
    const id = 'TB-' + Date.now().toString(36).toUpperCase();
    dispatch({ type: 'place', id });
    return id;
  }

  return (
    <ShopContext.Provider value={{
      cart: state.cart, lines, itemCount,
      totalCents: getTotalCents(state.cart), order: state.order,
      addItem: (id) => dispatch({ type: 'add', id }),
      decreaseItem: (id) => dispatch({ type: 'decrease', id }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      placeOrder,
      advanceOrder: () => dispatch({ type: 'advance' }),
    }}>
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const value = useContext(ShopContext);
  if (!value) throw new Error('useShop must be used within ShopProvider');
  return value;
}
