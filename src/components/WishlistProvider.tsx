"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { CatalogProduct } from "@/lib/catalog-types";
import { useAuth } from "@/components/AuthProvider";

type WishlistContextType = {
  items: CatalogProduct[];
  count: number;
  isFavorite: (productId: string) => boolean;
  toggleFavorite: (product: CatalogProduct) => boolean;
};

const WishlistContext = createContext<WishlistContextType | null>(null);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const { requireAccount } = useAuth();
  const [items, setItems] = useState<CatalogProduct[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("lavante-wishlist");
      if (saved) setItems(JSON.parse(saved));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("lavante-wishlist", JSON.stringify(items));
  }, [items, hydrated]);

  const value = useMemo(() => ({
    items,
    count: items.length,
    isFavorite: (productId: string) => items.some((item) => item.id === productId),
    toggleFavorite: (product: CatalogProduct) => {
      if (!requireAccount()) return false;
      setItems((current) => current.some((item) => item.id === product.id)
        ? current.filter((item) => item.id !== product.id)
        : [...current, product]);
      return true;
    },
  }), [items, requireAccount]);

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used inside WishlistProvider");
  return context;
}
