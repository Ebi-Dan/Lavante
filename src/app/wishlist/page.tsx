"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, Trash2, ShoppingBag } from "lucide-react";
import { useWishlist } from "@/components/WishlistProvider";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/catalog-types";
import { useAuth } from "@/components/AuthProvider";

export default function WishlistPage() {
  const { items, toggleFavorite } = useWishlist();
  const { addItem } = useCart();
  const { isLoading: authLoading } = useAuth();

  if (!items.length) {
    return (
      <div className="mx-auto flex min-h-[560px] max-w-xl flex-col items-center justify-center px-5 text-center">
        <Heart size={38} strokeWidth={1.5} />
        <h1 className="mt-5 text-3xl font-black uppercase">Your wishlist is empty</h1>
        <p className="mt-3 text-sm text-black/55">Save products you love and come back to them anytime.</p>
        <Link href="/shop" className="mt-7 flex h-12 items-center bg-black px-7 text-xs font-black uppercase tracking-wider text-white">Explore products</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-10">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="text-xs font-black uppercase tracking-[.18em] text-[#9a8050]">Saved products</p>
          <h1 className="mt-2 text-4xl font-black uppercase">Your Wishlist</h1>
        </div>
        <span className="text-sm text-black/50">{items.length} {items.length === 1 ? "item" : "items"}</span>
      </div>

      <div className="grid grid-cols-2 gap-x-2 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-4">
        {items.map((product) => (
          <article key={product.id} className="group">
            <div className="relative aspect-[4/5] overflow-hidden bg-[#f2f2ef]">
              <Link href={`/product/${product.slug}`}>
                <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
              </Link>
              <button
                type="button"
                onClick={() => toggleFavorite(product)}
                disabled={authLoading}
                aria-label={`Remove ${product.name} from wishlist`}
                className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm"
              >
                <Trash2 size={16} />
              </button>
            </div>
            <div className="pt-4">
              <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#9a8050]">{product.brand}</p>
              <Link href={`/product/${product.slug}`}><h2 className="mt-1 text-sm font-semibold sm:text-base">{product.name}</h2></Link>
              <b className="mt-2 block text-sm">{formatNaira(product.sale_price ?? product.price)}</b>
              <button
                type="button"
                onClick={() => addItem(product, 1)}
                disabled={authLoading}
                className="mt-4 flex h-11 w-full items-center justify-center gap-2 bg-[#171717] text-xs font-bold uppercase tracking-wider text-white"
              >
                <ShoppingBag size={16} /> Add to cart
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
