"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { formatNaira } from "@/lib/catalog-types";
import { supabase } from "@/lib/supabase";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);

  if (!items.length) {
    return <div className="mx-auto flex min-h-[560px] max-w-xl flex-col items-center justify-center px-5 text-center"><h1 className="text-3xl font-black uppercase">Nothing to checkout</h1><p className="mt-3 text-sm text-black/55">Add a product to your cart before placing an order.</p><Link href="/shop" className="mt-7 flex h-12 items-center bg-black px-7 text-xs font-black uppercase tracking-wider text-white">Shop products</Link></div>;
  }

  async function placeOrder() {
    setPlacing(true);
    const orderNumber = `LV-${new Date().getFullYear()}-${Date.now().toString().slice(-6)}`;

    if (supabase) {
      const { data: order, error } = await supabase.from("orders").insert({
        order_number: orderNumber,
        payment_method: "pay_on_delivery",
        total: subtotal,
        contact: { phone: "" },
        delivery: { state: "Lagos", method: "delivery" },
      }).select("id").single();

      if (!error && order) {
        await supabase.from("order_items").insert(items.map(({ product, quantity, variant }) => ({
          order_id: order.id,
          product_id: /^[0-9a-f-]{36}$/i.test(product.id) ? product.id : null,
          name: product.name,
          price: product.sale_price ?? product.price,
          quantity,
          variant: variant ?? null,
        })));
      }
    }

    clearCart();
    router.push(`/checkout/confirmation?order=${encodeURIComponent(orderNumber)}&total=${encodeURIComponent(subtotal)}`);
  }

  return (
    <div className="mx-auto max-w-[1200px] px-5 py-12 lg:px-10">
      <h1 className="text-4xl font-semibold">Checkout</h1>
      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <form className="space-y-8" onSubmit={(event) => { event.preventDefault(); placeOrder(); }}>
          <section><h2 className="mb-4 text-lg font-semibold">Contact</h2><input required type="email" placeholder="Email address" className="h-12 w-full border border-black/15 px-4"/><input required placeholder="Phone number" className="mt-3 h-12 w-full border border-black/15 px-4"/></section>
          <section><h2 className="mb-4 text-lg font-semibold">Delivery details</h2><div className="grid gap-3 sm:grid-cols-2"><input required placeholder="Full name" className="h-12 border border-black/15 px-4 sm:col-span-2"/><input required placeholder="Street address" className="h-12 border border-black/15 px-4 sm:col-span-2"/><select className="h-12 border border-black/15 px-4"><option>Lagos</option><option>Abuja</option><option>Rivers</option></select><select className="h-12 border border-black/15 px-4"><option>Ikeja</option><option>Lekki</option><option>Surulere</option></select></div></section>
          <section><h2 className="mb-4 text-lg font-semibold">Payment method</h2><label className="flex cursor-pointer items-start gap-3 border border-black/15 p-4"><input type="radio" name="payment" defaultChecked/><span><b className="block text-sm">Pay on Delivery</b><small className="text-black/50">Available in Lagos only</small></span></label><label className="mt-3 flex cursor-pointer items-start gap-3 border border-black/15 p-4"><input type="radio" name="payment"/><span><b className="block text-sm">Bank Transfer + WhatsApp Receipt</b><small className="text-black/50">Pay to the account shown after placing your order</small></span></label></section>
          <button disabled={placing} className="h-13 w-full bg-[#171717] text-xs font-bold uppercase tracking-wider text-white">{placing ? "Placing order…" : "Place order"}</button>
        </form>
        <aside className="h-fit border border-black/10 p-6">
          <h2 className="text-xl font-semibold">Your order</h2>
          <div className="mt-5 space-y-3 border-b border-black/10 pb-5 text-sm">{items.map(({ product, quantity }) => <div key={product.id} className="flex justify-between gap-4"><span>{product.name} × {quantity}</span><b>{formatNaira((product.sale_price ?? product.price) * quantity)}</b></div>)}</div>
          <div className="mt-5 flex justify-between"><b>Total</b><b>{formatNaira(subtotal)}</b></div>
        </aside>
      </div>
    </div>
  );
}
