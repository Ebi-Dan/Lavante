import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, MessageCircle } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getCatalogProducts } from "@/lib/catalog-server";

async function EssentialsGrid() {
  const products = await getCatalogProducts();
  const cosmetics = products.filter((product) => product.department === "cosmetics");
  const footwear = products.filter((product) => product.department === "footwear");
  const items = [...cosmetics, ...footwear].slice(0, 12);

  if (items.length === 0) {
    return <p role="status" className="py-16 text-center text-sm text-black/55">No products are available right now. Please check back soon.</p>;
  }

  return (
    <div className="grid grid-cols-2 gap-x-3 gap-y-9 px-4 sm:grid-cols-3 sm:gap-x-5 sm:px-8 lg:grid-cols-4 lg:px-10">
      {items.map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative min-h-[510px] overflow-hidden bg-[#241f1c] text-white sm:min-h-[620px]">
        <Image src="/images/IMG-20261203-WA0015.jpg" alt="Lavante cosmetics and grooming essentials" fill priority sizes="100vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />
        <div className="relative mx-auto flex min-h-[510px] max-w-[1440px] items-center px-5 py-16 sm:min-h-[620px] sm:px-10">
          <div className="max-w-[620px]">
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.28em] text-[#e1c994] sm:text-sm">The Lavante beauty edit</p>
            <h1 className="text-5xl font-semibold leading-[1.02] tracking-[-0.045em] sm:text-7xl lg:text-[88px]">Care that<br />feels like you.</h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-white/85 sm:text-base">Discover everyday skincare, grooming and fragrance, thoughtfully chosen for your routine.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/cosmetics" className="flex h-12 items-center bg-white px-6 text-xs font-bold uppercase tracking-wider text-[#211d1a]">Shop cosmetics <ArrowRight size={15} className="ml-3" /></Link>
              <Link href="/footwear" className="flex h-12 items-center border border-white/70 px-6 text-xs font-bold uppercase tracking-wider text-white">Explore footwear</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] py-12 sm:py-16">
        <div className="mb-7 flex flex-col gap-3 px-5 sm:flex-row sm:items-end sm:justify-between sm:px-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a8050]">Cosmetics first, essentials always</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-[-0.035em] sm:text-4xl">Find your everyday favourites</h2>
          </div>
          <Link href="/shop" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider underline underline-offset-4">Browse all products <ArrowRight size={14} /></Link>
        </div>
        <Suspense fallback={<ProductGridSkeleton className="grid grid-cols-2 gap-x-3 gap-y-9 px-4 sm:grid-cols-3 sm:gap-x-5 sm:px-8 lg:grid-cols-4 lg:px-10" count={8} />}>
          <EssentialsGrid />
        </Suspense>
      </section>

      <section className="relative mx-4 mb-12 min-h-[300px] overflow-hidden bg-[#272421] text-white sm:mx-8 sm:mb-16 lg:mx-10">
        <Image src="/images/IMG-20261203-WA0010.jpg" alt="A considered selection of men's footwear" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/35 to-transparent" />
        <div className="relative flex min-h-[300px] items-center px-6 py-10 sm:px-12">
          <div className="max-w-md">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e1c994]">A little something extra</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">Footwear, thoughtfully chosen.</h2>
            <p className="mt-3 text-sm leading-6 text-white/80">Complete your look with our curated selection of everyday shoes.</p>
            <Link href="/footwear" className="mt-6 inline-flex h-11 items-center gap-3 bg-white px-5 text-xs font-bold uppercase tracking-wider text-black">Explore footwear <ArrowRight size={15} /></Link>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 border-y border-black/10 lg:grid-cols-4">
        {[[Truck, "Pay on Delivery", "Lagos only"], [ShieldCheck, "Nationwide Delivery", "Across Nigeria"], [RotateCcw, "Easy Returns", "Simple returns"], [MessageCircle, "WhatsApp Support", "Here when you need us"]].map(([Icon, title, text]) => {
          const I = Icon as typeof Truck;
          return <div key={String(title)} className="flex min-h-32 flex-col items-center justify-center border-r border-black/10 px-3 text-center last:border-r-0"><I size={22} /><b className="mt-3 text-[11px] uppercase sm:text-sm">{String(title)}</b><span className="mt-1 text-[10px] text-black/50">{String(text)}</span></div>;
        })}
      </section>
    </>
  );
}
