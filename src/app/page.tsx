import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Truck, ShieldCheck, RotateCcw, MessageCircle } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getCatalogProducts } from "@/lib/catalog-server";

async function NewArrivalsGrid() {
  const products = await getCatalogProducts();
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-8 px-2 sm:grid-cols-3 sm:px-5 lg:grid-cols-4 lg:px-8">
      {products.slice(0, 8).map((product) => <ProductCard key={product.id} product={product} />)}
    </div>
  );
}

async function TrendingGrid() {
  const products = await getCatalogProducts();
  return (
    <div className="grid grid-cols-2 gap-x-2 gap-y-8 px-2 sm:grid-cols-3 sm:px-5 lg:grid-cols-4 lg:px-8">
      {[products[4], products[8], products[10], products[11]].filter(Boolean).map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative h-[520px] overflow-hidden bg-[#111] text-white sm:h-[620px] lg:h-[680px]">
        <Image src="/images/IMG-20261203-WA0011.jpg" alt="Lavante premium menswear" fill priority className="object-cover object-[62%_center]" />
        <div className="absolute inset-0 bg-black/30" />
        <div className="relative mx-auto flex h-full max-w-[1440px] items-end px-5 pb-12 sm:px-8 sm:pb-16 lg:items-center lg:px-10 lg:pb-0">
          <div className="max-w-[680px]">
            <p className="mb-3 text-xs font-black uppercase tracking-[0.28em] sm:text-sm">Lavante Essentials</p>
            <h1 className="text-[48px] font-black uppercase leading-[0.88] tracking-[-0.055em] sm:text-[72px] lg:text-[104px]">Shoes &amp;<br />Grooming</h1>
            <p className="mt-5 max-w-md text-sm font-medium leading-6 text-white/85 sm:text-base">Premium pieces for men who know their presence matters.</p>
            <div className="mt-7 flex gap-3">
              <Link href="/footwear" className="flex h-12 items-center bg-white px-6 text-xs font-black uppercase tracking-wider text-black">Shop footwear</Link>
              <Link href="/cosmetics" className="flex h-12 items-center border-2 border-white px-6 text-xs font-black uppercase tracking-wider text-white">Shop grooming</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-14 lg:py-16">
        <div className="mb-5 flex items-end justify-between px-5 sm:px-8 lg:px-10"><h2 className="text-2xl font-black uppercase tracking-[-0.03em] sm:text-4xl">New Arrivals</h2><Link href="/shop?sort=new" className="text-xs font-black uppercase underline underline-offset-4">View all</Link></div>
        <Suspense fallback={<ProductGridSkeleton className="grid grid-cols-2 gap-x-2 gap-y-8 px-2 sm:grid-cols-3 sm:px-5 lg:grid-cols-4 lg:px-8" />}>
          <NewArrivalsGrid />
        </Suspense>
      </section>

      <section className="grid lg:grid-cols-2">
        <Link href="/footwear" className="group relative h-[440px] overflow-hidden sm:h-[560px]"><Image src="/images/IMG-20261203-WA0010.jpg" alt="Lavante men's footwear" fill className="object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" /><div className="absolute bottom-8 left-5 text-white sm:left-8"><p className="text-xs font-bold uppercase tracking-[0.22em]">Men's</p><h2 className="mt-2 text-4xl font-black uppercase sm:text-6xl">Footwear</h2><span className="mt-5 flex items-center gap-2 text-xs font-black uppercase">Shop now <ArrowRight size={16}/></span></div></Link>
        <Link href="/cosmetics" className="group relative h-[440px] overflow-hidden sm:h-[560px]"><Image src="/images/IMG-20261203-WA0015.jpg" alt="Lavante cosmetics and grooming" fill className="object-cover transition duration-700 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" /><div className="absolute bottom-8 left-5 text-white sm:left-8"><p className="text-xs font-bold uppercase tracking-[0.22em]">Men's</p><h2 className="mt-2 text-4xl font-black uppercase sm:text-6xl">Grooming</h2><span className="mt-5 flex items-center gap-2 text-xs font-black uppercase">Shop now <ArrowRight size={16}/></span></div></Link>
      </section>

      <section className="py-10 sm:py-14 lg:py-16"><div className="mb-5 px-5 sm:px-8 lg:px-10"><p className="text-xs font-black uppercase tracking-[0.18em]">Most wanted</p><h2 className="mt-1 text-2xl font-black uppercase tracking-[-0.03em] sm:text-4xl">Trending Now</h2></div><Suspense fallback={<ProductGridSkeleton className="grid grid-cols-2 gap-x-2 gap-y-8 px-2 sm:grid-cols-3 sm:px-5 lg:grid-cols-4 lg:px-8" count={4} />}><TrendingGrid /></Suspense></section>

      <section className="grid grid-cols-2 border-y border-black/10 lg:grid-cols-4">{[[Truck,"Pay on Delivery","Lagos only"],[ShieldCheck,"Nationwide Delivery","Across Nigeria"],[RotateCcw,"Easy Returns","Simple returns"],[MessageCircle,"WhatsApp Support","Here when you need us"]].map(([Icon,title,text]) => { const I = Icon as typeof Truck; return <div key={String(title)} className="flex min-h-32 flex-col items-center justify-center border-r border-black/10 px-3 text-center last:border-r-0"><I size={22}/><b className="mt-3 text-[11px] uppercase sm:text-sm">{String(title)}</b><span className="mt-1 text-[10px] text-black/50">{String(text)}</span></div>})}</section>
    </>
  );
}
