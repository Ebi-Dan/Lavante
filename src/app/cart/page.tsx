"use client";

import Link from "next/link";
import Image from "next/image";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/catalog-types";

export default function CartPage() {
  const { items, subtotal, setQuantity, removeItem } = useCart();

  if (!items.length) {
    return (
      <div className="mx-auto flex min-h-[560px] max-w-xl flex-col items-center justify-center px-5 text-center">
        <ShoppingBag size={38} strokeWidth={1.5} />
        <h1 className="mt-5 text-3xl font-black uppercase">Your cart is empty</h1>
        <p className="mt-3 text-sm text-black/55">Explore footwear and grooming essentials from Lavante.</p>
        <Link href="/shop" className="mt-7 flex h-12 items-center bg-black px-7 text-xs font-black uppercase tracking-wider text-white">Continue shopping</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto min-h-[580px] max-w-[1200px] px-5 py-12 lg:px-10">
      <h1 className="text-4xl font-black uppercase">Your Cart <span className="text-base font-normal text-black/40">({items.length} {items.length === 1 ? "item" : "items"})</span></h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="border-t border-black/10">
          {items.map(({ product, quantity, variant }) => (
            <div key={`${product.id}-${variant ?? "default"}`} className="flex gap-4 border-b border-black/10 py-6">
              <div className="relative h-32 w-28 shrink-0 bg-[#f2f2ef]"><Image src={product.image} alt={product.name} fill className="object-cover"/></div>
              <div className="flex flex-1 flex-col">
                <b>{product.name}</b>
                {variant && <p className="mt-1 text-xs text-black/50">{variant}</p>}
                <b className="mt-3">{formatNaira(product.sale_price ?? product.price)}</b>
                <div className="mt-auto flex items-center justify-between">
                  <div className="flex h-9 border border-black/15">
                    <button aria-label={`Decrease ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity - 1, variant)} disabled={quantity <= 1} className="w-9 disabled:cursor-not-allowed disabled:text-black/25"><Minus size={13}/></button>
                    <span className="flex w-9 items-center justify-center text-sm">{quantity}</span>
                    <button aria-label={`Increase ${product.name} quantity`} onClick={() => setQuantity(product.id, quantity + 1, variant)} className="w-9"><Plus size={13}/></button>
                  </div>
                  <button aria-label={`Remove ${product.name}`} onClick={() => removeItem(product.id, variant)}><Trash2 size={17}/></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        <aside className="h-fit border border-black/10 p-6">
          <h2 className="text-xl font-semibold">Order Summary</h2>
          <div className="mt-6 space-y-3 border-b border-black/10 pb-5 text-sm">
            <div className="flex justify-between"><span>Subtotal</span><b>{formatNaira(subtotal)}</b></div>
            <div className="flex justify-between"><span>Delivery</span><span>Calculated at checkout</span></div>
          </div>
          <div className="mt-5 flex justify-between"><b>Total</b><b>{formatNaira(subtotal)}</b></div>
          <Link href="/checkout" className="mt-6 flex h-13 items-center justify-center bg-[#171717] text-xs font-bold uppercase tracking-wider text-white">Proceed to checkout</Link>
        </aside>
      </div>
    </div>
  );
}
