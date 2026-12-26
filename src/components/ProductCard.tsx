"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useState } from "react";
import type { CatalogProduct } from "@/lib/catalog-types";
import { formatNaira } from "@/lib/catalog-types";
import { useCart } from "@/components/CartProvider";
import { useWishlist } from "@/components/WishlistProvider";
import { useAuth } from "@/components/AuthProvider";

export default function ProductCard({ product }: { product: CatalogProduct }) {
  const { addItem } = useCart();
  const { isFavorite, toggleFavorite } = useWishlist();
  const { isLoading: authLoading } = useAuth();
  const [added, setAdded] = useState(false);
  const favorite = isFavorite(product.id);

  const addToCart = () => {
    if (!addItem(product, 1)) return;
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1200);
  };

  const toggleWishlist = () => {
    toggleFavorite(product);
  };

  return (
    <article className="group">
      <div className="relative aspect-[4/5] overflow-hidden bg-[#f2f2ef]">
        <Link href={`/product/${product.slug}`}>
          <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
        </Link>
        {product.sale_price && <span className="absolute left-3 top-3 bg-white px-2 py-1 text-[10px] font-bold uppercase tracking-wider">Sale</span>}
        <button aria-label={`Add ${product.name} to wishlist`} onClick={toggleWishlist} disabled={authLoading} className="absolute right-3 top-3 rounded-full bg-white p-2 shadow-sm">
          <Heart size={16} color={favorite ? "red" : "currentColor"} />
        </button>
        <button onClick={addToCart} disabled={authLoading} className="absolute bottom-3 left-3 right-3 translate-y-0 bg-white py-3 text-center text-xs font-bold uppercase tracking-wider transition md:translate-y-4 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
          {added ? "Added to cart" : "Add to cart"}
        </button>
      </div>
      <div className="pt-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#9a8050]">{product.brand}</p>
        <Link href={`/product/${product.slug}`}><h3 className="mt-1 text-sm font-semibold sm:text-base">{product.name}</h3></Link>
        <div className="mt-2 flex gap-2 text-sm"><b>{formatNaira(product.sale_price ?? product.price)}</b>{product.sale_price && <s className="text-black/40">{formatNaira(product.price)}</s>}</div>
      </div>
    </article>
  );
}
