"use client";

import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useAuth } from "@/components/AuthProvider";
import type { CatalogProduct } from "@/lib/catalog-types";

export default function AddToCartButton({ product, variant }: { product: CatalogProduct; variant?: string }) {
  const { addItem } = useCart();
  const { isLoading: authLoading } = useAuth();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  return (
    <>
      <div className="mt-8 flex items-center gap-3">
        <div className="flex h-13 border border-black/15">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity <= 1}
            className="w-11 disabled:cursor-not-allowed disabled:text-black/25"
          >
            −
          </button>
          <span className="flex w-10 items-center justify-center text-sm">{quantity}</span>
          <button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)} className="w-11">
            +
          </button>
        </div>
        <button
          type="button"
          onClick={() => {
            if (!addItem(product, quantity, variant)) return;
            setAdded(true);
            window.setTimeout(() => setAdded(false), 1400);
          }}
          disabled={authLoading}
          className="h-13 flex-1 bg-[#171717] px-5 text-xs font-bold uppercase tracking-wider text-white"
        >
          {added ? "Added to cart" : "Add to cart"}
        </button>
      </div>
    </>
  );
}
