import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import ProductPagination from "@/components/ProductPagination";
import { getCatalogProducts } from "@/lib/catalog-server";
import { CATALOG_PAGE_SIZE, getRequestedPage, type CatalogSearchParams } from "@/lib/catalog-pagination";

async function FootwearProductGrid({ searchParams }: { searchParams: Promise<CatalogSearchParams> }) {
  const params = await searchParams;
  const products = await getCatalogProducts();
  const items = products.filter(p => p.department === "footwear");
  const pageCount = Math.max(1, Math.ceil(items.length / CATALOG_PAGE_SIZE));
  const page = Math.min(getRequestedPage(params.page), pageCount);
  const visibleItems = items.slice((page - 1) * CATALOG_PAGE_SIZE, page * CATALOG_PAGE_SIZE);

  return (
    <>
      <p className="mb-6 text-sm text-black/55">Showing {items.length ? (page - 1) * CATALOG_PAGE_SIZE + 1 : 0}–{Math.min(page * CATALOG_PAGE_SIZE, items.length)} of {items.length} products</p>
      {visibleItems.length ? (
        <div className="grid gap-x-4 gap-y-9 sm:grid-cols-2 sm:gap-x-5 lg:grid-cols-4">
          {visibleItems.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      ) : (
        <p role="status" className="py-16 text-center text-sm text-black/55">No footwear is available right now. Please check back soon.</p>
      )}
      <ProductPagination page={page} pageSize={CATALOG_PAGE_SIZE} totalItems={items.length} pathname="/footwear" />
    </>
  );
}

export default function FootwearPage({ searchParams }: { searchParams: Promise<CatalogSearchParams> }) {
  return (
    <>
      <section className="relative h-[300px] text-white sm:h-[340px]">
        <Image
          src="/images/IMG-20261203-WA0010.jpg"
          alt="Lavante footwear"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative flex h-full items-center justify-center text-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.28em] text-[#e1c994]">
              A curated collection
            </p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">Men&apos;s Footwear</h1>
            <p className="mx-auto mt-3 max-w-md text-sm text-white/80">A considered selection of shoes to complete your everyday look.</p>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-10">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All footwear", "Sneakers", "Casual Shoes", "Loafers & Slip-Ons", "Sandals", "Boots", "Trainers"].map((category, i) => (
            <Link
              key={category}
              href={i === 0 ? "/footwear" : `/shop?q=${encodeURIComponent(category)}`}
              className={`border px-4 py-2 text-xs ${
                i === 0 ? "border-black bg-black text-white" : "border-black/15 hover:border-black"
              }`}
            >
              {category}
            </Link>
          ))}
        </div>
        <Suspense fallback={<ProductGridSkeleton className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" />}>
          <FootwearProductGrid searchParams={searchParams} />
        </Suspense>
      </div>
    </>
  );
}
