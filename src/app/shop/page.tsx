import { Suspense } from "react";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import { getCatalogProducts } from "@/lib/catalog-server";

type ShopSearchParams = {
  q?: string | string[];
};

async function ShopProductGrid({ searchParams }: { searchParams: Promise<ShopSearchParams> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const products = await getCatalogProducts();
  const matchingProducts = query
    ? products.filter((product) =>
        `${product.name} ${product.brand} ${product.department} ${product.subcategory} ${product.description}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
    : products;

  return (
    <>
      {query && (
        <p className="mb-5 text-sm text-black/60">
          {matchingProducts.length} result{matchingProducts.length === 1 ? "" : "s"} for &ldquo;{query}&rdquo;
        </p>
      )}
      {matchingProducts.length > 0 ? (
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {matchingProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p role="status" className="py-16 text-center text-sm text-black/55">
          {query ? `No products match "${query}". Try another search.` : "No active products are available right now."}
        </p>
      )}
    </>
  );
}

export default function ShopPage({ searchParams }: { searchParams: Promise<ShopSearchParams> }) {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9a8050]">
            Lavante
          </p>
          <h1 className="mt-2 text-4xl font-semibold">Shop All</h1>
        </div>
        <form action="/shop" method="get" role="search" className="flex h-12 border border-black/15 sm:w-80">
          <input
            type="search"
            name="q"
            aria-label="Search products"
            placeholder="Search products"
            className="min-w-0 flex-1 px-4 outline-none"
          />
          <button type="submit" className="bg-[#171717] px-4 text-xs font-bold uppercase tracking-wider text-white">
            Search
          </button>
        </form>
      </div>
      <div className="mb-8 grid gap-3 border-y border-black/10 py-5 sm:grid-cols-2 lg:grid-cols-5">
        <select className="h-11 border border-black/15 px-3">
          <option>Department</option>
        </select>
        <select className="h-11 border border-black/15 px-3">
          <option>Subcategory</option>
        </select>
        <select className="h-11 border border-black/15 px-3">
          <option>Price</option>
        </select>
        <select className="h-11 border border-black/15 px-3">
          <option>Size</option>
        </select>
        <select className="h-11 border border-black/15 px-3">
          <option>Featured</option>
        </select>
      </div>
      <Suspense fallback={<ProductGridSkeleton className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" />}>
        <ShopProductGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
