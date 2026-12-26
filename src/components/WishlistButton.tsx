"use client";

import { Heart } from "lucide-react";
import type { CatalogProduct } from "@/lib/catalog-types";
import { useWishlist } from "@/components/WishlistProvider";
import { useAuth } from "@/components/AuthProvider";

export default function WishlistButton({ product, fullWidth = false }: { product: CatalogProduct; fullWidth?: boolean }) {
  const { isFavorite, toggleFavorite } = useWishlist();
  const { isLoading: authLoading } = useAuth();
  const favorite = isFavorite(product.id);

  return (
    <button
      type="button"
      onClick={() => toggleFavorite(product)}
      disabled={authLoading}
      aria-label={favorite ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
      aria-pressed={favorite}
      className={fullWidth
        ? "mt-3 flex h-13 w-full items-center justify-center gap-2 border border-black/15 text-xs font-bold uppercase tracking-wider"
        : "flex h-13 w-13 items-center justify-center border border-black/15"}
    >
      <Heart size={19} fill={favorite ? "currentColor" : "none"} className={favorite ? "text-red-600" : "text-black"} />
      {fullWidth && <span>{favorite ? "Remove from wishlist" : "Add to wishlist"}</span>}
    </button>
  );
}
