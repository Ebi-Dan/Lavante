import { Suspense } from "react";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getCatalogProducts } from "@/lib/catalog-server";

async function CosmeticsProductGrid() {
  const products = await getCatalogProducts();
  const items = products.filter(p => p.department === "cosmetics");
  return (
    <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(p => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}

export default function CosmeticsPage() {
  return (
    <>
      <section className="relative h-[350px] text-white">
        <Image
          src="/images/IMG-20261203-WA0015.jpg"
          alt="Lavante grooming"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/55" />
        <div className="relative flex h-full items-center justify-center text-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.28em] text-[#d1b879]">
              Lavante Groom
            </p>
            <h1 className="mt-3 text-5xl font-semibold">
              Cosmetics & Grooming
            </h1>
          </div>
        </div>
      </section>
      <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-10">
        <div className="mb-8 flex flex-wrap gap-2">
          {["All", "Beard Care", "Skincare", "Body Care", "Hair Care", "Fragrance"].map(
            (x, i) => (
              <button
                key={x}
                className={`border px-4 py-2 text-xs ${
                  i === 0
                    ? "border-black bg-black text-white"
                    : "border-black/15"
                }`}
              >
                {x}
              </button>
            )
          )}
        </div>
        <Suspense fallback={<ProductGridSkeleton className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" />}>
          <CosmeticsProductGrid />
        </Suspense>
      </div>
    </>
  );
}
