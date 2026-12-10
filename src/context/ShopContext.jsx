import { createContext, useContext, useEffect, useReducer, useState } from 'react';
import { STORAGE_KEY, emptyShop, getCartLines, getTotalCents, restoreShop, shopReducer } from '../lib/shop';

const ShopContext = createContext(null);

function loadShop() {
  try {
    return restoreShop(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return emptyShop();
  }
}

export function ShopProvider({ children }) {
  const [state, dispatch] = useReducer(shopReducer, undefined, loadShop);
  const [storageAvailable, setStorageAvailable] = useState(true);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setStorageAvailable(true);
    } catch {
      // Ordering remains usable in memory if the browser blocks persistence.
      setStorageAvailable(false);
    }
  }, [state]);

  const lines = getCartLines(state.cart);
  const itemCount = lines.reduce((sum, item) => sum + item.qty, 0);

  function placeOrder() {
    if (state.cart.length === 0) return null;
    const createdAt = Date.now();
    const randomPart = window.crypto?.randomUUID?.().slice(0, 8) || Math.random().toString(36).slice(2, 10);
    const id = ('TB-' + createdAt.toString(36) + '-' + randomPart).toUpperCase();
    dispatch({ type: 'place', id, createdAt });
    return id;
  }

  return (
    <ShopContext.Provider value={{
      cart: state.cart, lines, itemCount,
      totalCents: getTotalCents(state.cart), order: state.order,
      storageAvailable,
      addItem: (id) => dispatch({ type: 'add', id }),
      decreaseItem: (id) => dispatch({ type: 'decrease', id }),
      removeItem: (id) => dispatch({ type: 'remove', id }),
      clearCart: () => dispatch({ type: 'clear' }),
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
