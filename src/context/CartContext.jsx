import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { PRODUCTS } from '../data/products';

const CartContext = createContext(null);
const STORAGE_KEY = 'voltsound-cart-lines-v1';

function normalizeLines(raw) {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((x) => x && typeof x.id === 'string' && Number.isFinite(x.qty) && x.qty > 0)
    .map((x) => ({ id: x.id, qty: Math.min(99, Math.floor(x.qty)) }));
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) setLines(normalizeLines(JSON.parse(stored)));
    } catch {
      setLines([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore quota */
    }
  }, [lines]);

  const items = useMemo(() => {
    return lines
      .map((line) => {
        const product = PRODUCTS.find((p) => p.id === line.id);
        if (!product) return null;
        return { ...product, quantity: line.qty };
      })
      .filter(Boolean);
  }, [lines]);

  const cartCount = useMemo(
    () => items.reduce((n, row) => n + row.quantity, 0),
    [items],
  );

  const total = useMemo(
    () => items.reduce((sum, row) => sum + row.price * row.quantity, 0),
    [items],
  );

  const addToCart = useCallback((product) => {
    setLines((prev) => {
      const next = [...prev];
      const idx = next.findIndex((l) => l.id === product.id);
      if (idx >= 0) {
        next[idx] = {
          ...next[idx],
          qty: Math.min(99, next[idx].qty + 1),
        };
      } else {
        next.push({ id: product.id, qty: 1 });
      }
      return next;
    });
    setCartOpen(true);
  }, []);

  const removeLine = useCallback((productId) => {
    setLines((prev) => prev.filter((l) => l.id !== productId));
  }, []);

  const setQuantity = useCallback((productId, qty) => {
    const q = Math.max(0, Math.min(99, Math.floor(qty)));
    setLines((prev) => {
      if (q <= 0) return prev.filter((l) => l.id !== productId);
      const idx = prev.findIndex((l) => l.id === productId);
      if (idx < 0) return [...prev, { id: productId, qty: q }];
      const next = [...prev];
      next[idx] = { ...next[idx], qty: q };
      return next;
    });
  }, []);

  const increment = useCallback((productId) => {
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.id === productId);
      if (idx < 0) return [...prev, { id: productId, qty: 1 }];
      const next = [...prev];
      next[idx] = {
        ...next[idx],
        qty: Math.min(99, next[idx].qty + 1),
      };
      return next;
    });
  }, []);

  const decrement = useCallback((productId) => {
    setLines((prev) => {
      const idx = prev.findIndex((l) => l.id === productId);
      if (idx < 0) return prev;
      const q = prev[idx].qty - 1;
      if (q <= 0) return prev.filter((l) => l.id !== productId);
      const next = [...prev];
      next[idx] = { ...next[idx], qty: q };
      return next;
    });
  }, []);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const value = useMemo(
    () => ({
      items,
      lines,
      cartCount,
      total,
      cartOpen,
      openCart,
      closeCart,
      addToCart,
      removeLine,
      setQuantity,
      increment,
      decrement,
    }),
    [
      items,
      lines,
      cartCount,
      total,
      cartOpen,
      openCart,
      closeCart,
      addToCart,
      removeLine,
      setQuantity,
      increment,
      decrement,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
