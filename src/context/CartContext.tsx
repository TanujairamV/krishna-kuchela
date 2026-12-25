import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  CartItemEntry,
  Product,
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  products,
} from '../data/products';
import { useLanguage } from '../i18n/LanguageContext';

const CART_STORAGE_KEY = 'kkk_cart_v1';

type CartQuantities = Record<string, number>;

interface CartContextValue {
  items: CartItemEntry[];
  totalItems: number;
  totalPrice: number;
  isOpen: boolean;
  lastAddedId: string | null;
  getQuantity: (productId: string) => number;
  incrementItem: (productId: string) => void;
  decrementItem: (productId: string) => void;
  setItemQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  checkoutWhatsAppUrl: string;
}

const CartContext = createContext<CartContextValue | null>(null);

const validProductIds = new Set(products.map((p) => p.id));

function loadStoredQuantities(): CartQuantities {
  if (typeof window === 'undefined') {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const sanitized: CartQuantities = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (
        validProductIds.has(id) &&
        typeof qty === 'number' &&
        Number.isInteger(qty) &&
        qty > 0
      ) {
        sanitized[id] = qty;
      }
    }
    return sanitized;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { lang } = useLanguage();
  const [quantities, setQuantities] = useState<CartQuantities>(() =>
    loadStoredQuantities()
  );
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedId, setLastAddedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Ignore storage quota or private mode errors cleanly
    }
  }, [quantities]);

  useEffect(() => {
    function handleStorage(event: StorageEvent) {
      if (event.key === CART_STORAGE_KEY) {
        setQuantities(loadStoredQuantities());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    if (!lastAddedId) return;
    const timer = window.setTimeout(() => setLastAddedId(null), 500);
    return () => window.clearTimeout(timer);
  }, [lastAddedId]);

  const getQuantity = useCallback(
    (productId: string) => quantities[productId] ?? 0,
    [quantities]
  );

  const incrementItem = useCallback((productId: string) => {
    if (!validProductIds.has(productId)) return;
    setQuantities((prev) => ({
      ...prev,
      [productId]: (prev[productId] ?? 0) + 1,
    }));
    setLastAddedId(productId);
  }, []);

  const decrementItem = useCallback((productId: string) => {
    setQuantities((prev) => {
      const current = prev[productId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return {
        ...prev,
        [productId]: current - 1,
      };
    });
  }, []);

  const setItemQuantity = useCallback((productId: string, quantity: number) => {
    if (!validProductIds.has(productId)) return;
    setQuantities((prev) => {
      if (quantity <= 0 || !Number.isFinite(quantity)) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return {
        ...prev,
        [productId]: Math.floor(quantity),
      };
    });
  }, []);

  const removeItem = useCallback((productId: string) => {
    setQuantities((prev) => {
      if (!(productId in prev)) return prev;
      const next = { ...prev };
      delete next[productId];
      return next;
    });
  }, []);

  const clearCart = useCallback(() => {
    setQuantities({});
  }, []);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((prev) => !prev), []);

  const items = useMemo<CartItemEntry[]>(() => {
    const productMap = new Map<string, Product>(products.map((p) => [p.id, p]));
    const list: CartItemEntry[] = [];
    for (const product of products) {
      const qty = quantities[product.id];
      if (qty && qty > 0 && productMap.has(product.id)) {
        list.push({ product, quantity: qty });
      }
    }
    return list;
  }, [quantities]);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [items]
  );

  const checkoutWhatsAppUrl = useMemo(
    () => buildWhatsAppUrl(buildCartWhatsAppMessage(items, lang)),
    [items, lang]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      totalItems,
      totalPrice,
      isOpen,
      lastAddedId,
      getQuantity,
      incrementItem,
      decrementItem,
      setItemQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      checkoutWhatsAppUrl,
    }),
    [
      items,
      totalItems,
      totalPrice,
      isOpen,
      lastAddedId,
      getQuantity,
      incrementItem,
      decrementItem,
      setItemQuantity,
      removeItem,
      clearCart,
      openCart,
      closeCart,
      toggleCart,
      checkoutWhatsAppUrl,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
