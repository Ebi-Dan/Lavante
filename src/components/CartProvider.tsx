"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog-types";
import { useAuth } from "@/components/AuthProvider";

export type CartItem = { product: CatalogProduct; quantity: number; variant?: string };

type CartContextType = {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: CatalogProduct, quantity?: number, variant?: string) => boolean;
  setQuantity: (productId: string, quantity: number, variant?: string) => void;
  removeItem: (productId: string, variant?: string) => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { requireAccount } = useAuth();
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lavante-cart");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("lavante-cart", JSON.stringify(items));
  }, [items, hydrated]);

  const addItem = (product: CatalogProduct, quantity = 1, variant?: string) => {
    if (!requireAccount()) return false;
    setItems((current) => {
      const found = current.find((item) => item.product.id === product.id && item.variant === variant);
      if (found) return current.map((item) => item.product.id === product.id && item.variant === variant ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { product, quantity, variant }];
    });
    return true;
  };

  const setQuantity = (productId: string, quantity: number, variant?: string) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));
    setItems((current) => current.map((item) =>
      item.product.id === productId && item.variant === variant
        ? { ...item, quantity: safeQuantity }
        : item
    ));
  };

  const removeItem = (productId: string, variant?: string) => {
    setItems((current) => current.filter((item) => !(item.product.id === productId && item.variant === variant)));
  };

  const value = useMemo(() => ({
    items,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + (item.product.sale_price ?? item.product.price) * item.quantity, 0),
    addItem,
    setQuantity,
    removeItem,
    clearCart: () => setItems([]),
  }), [items, addItem, requireAccount]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
