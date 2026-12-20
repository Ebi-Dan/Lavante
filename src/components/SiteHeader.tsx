"use client";

import Link from "next/link";
import Image from "next/image";
import { Search, Heart, ShoppingBag, Menu, X, UserRound } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartProvider";
import { useWishlist } from "@/components/WishlistProvider";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const { count: wishlistCount } = useWishlist();

  return (
    <>
      <div className="hidden border-b border-black/10 bg-white px-5 py-2 text-center text-[10px] font-bold uppercase tracking-[0.16em] sm:block">
        Thoughtful cosmetics &amp; grooming <span className="mx-3">•</span> Nationwide delivery <span className="mx-3">•</span> Pay on delivery in Lagos
      </div>
      <header className="sticky top-0 z-50 bg-white">
        <div className="relative flex h-[78px] items-center justify-between px-4 sm:h-[92px] sm:px-8">
          <button
            className="flex h-11 items-center gap-2 text-xs font-black uppercase tracking-wider"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={22} />}
            <span className="hidden sm:inline">Menu</span>
          </button>

          <Link href="/" className="absolute left-1/2 flex -translate-x-1/2 items-center justify-center" aria-label="Lavante home">
            <div className="rounded-full border-[3px] border-white shadow-[0_2px_12px_rgba(0,0,0,.12)]">
              <Image
                src="/images/Logo.jpg"
                alt="Lavante"
                width={72}
                height={72}
                priority
                className="h-14 w-14 rounded-full object-cover sm:h-[72px] sm:w-[72px]"
              />
            </div>
          </Link>

          <div className="flex items-center gap-2 sm:gap-4">
            <Link href="/account" className="hidden h-10 w-10 items-center justify-center rounded-full border border-black/10 sm:flex" aria-label="Account">
              <UserRound size={19} />
            </Link>
            <Link href="/wishlist" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/10" aria-label="Wishlist">
              <Heart size={19} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white">{wishlistCount}</span>
            </Link>
            <Link href="/cart" className="relative flex h-10 w-10 items-center justify-center rounded-full border border-black/10" aria-label="Cart">
              <ShoppingBag size={19} />
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-black px-1 text-[9px] font-bold text-white">{count}</span>
            </Link>
          </div>
        </div>

        <div className="px-4 pb-3 sm:px-8">
          <form action="/shop" method="get" role="search" className="mx-auto flex h-11 max-w-5xl items-center border border-black/10 bg-[#f7f7f7] px-3">
            <Search size={18} className="mx-1 mr-3 text-black/35" aria-hidden="true" />
            <input
              type="search"
              name="q"
              aria-label="Search products"
              placeholder="Search skincare, grooming, fragrance..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
            <button type="submit" className="h-9 bg-[#171717] px-4 text-xs font-bold uppercase tracking-wider text-white">
              Search
            </button>
          </form>
        </div>

        {open && (
          <nav className="absolute left-0 top-full w-full border-t border-black/10 bg-white px-5 py-5 shadow-xl sm:w-[420px]">
            {(
              [
                ["Home", "/"],
                ["About Us", "/about"],
                ["Cosmetics & Grooming", "/cosmetics"],
                ["Footwear · curated collection", "/footwear"],
                ["New Arrivals", "/shop?sort=new"],
                ["Track Order", "/track"],
                ["Help", "/help"],
              ]
            ).map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setOpen(false)} className="flex border-b border-black/5 py-4 text-sm font-black uppercase tracking-wider">
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>
    </>
  );
}
