import { Suspense } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import ProductGridSkeleton from "@/components/ProductGridSkeleton";
import ProductPagination from "@/components/ProductPagination";
import { getCatalogProducts } from "@/lib/catalog-server";
import { CATALOG_PAGE_SIZE, getRequestedPage, type CatalogSearchParams } from "@/lib/catalog-pagination";

async function ShopProductGrid({ searchParams }: { searchParams: Promise<CatalogSearchParams> }) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const products = await getCatalogProducts();
  const cosmeticsFirst = [
    ...products.filter((product) => product.department === "cosmetics"),
    ...products.filter((product) => product.department === "footwear"),
  ];
  const matchingProducts = query
    ? cosmeticsFirst.filter((product) =>
        `${product.name} ${product.brand} ${product.department} ${product.subcategory} ${product.description}`
          .toLowerCase()
          .includes(query.toLowerCase())
      )
    : cosmeticsFirst;
  const pageCount = Math.max(1, Math.ceil(matchingProducts.length / CATALOG_PAGE_SIZE));
  const page = Math.min(getRequestedPage(params.page), pageCount);
  const visibleProducts = matchingProducts.slice((page - 1) * CATALOG_PAGE_SIZE, page * CATALOG_PAGE_SIZE);

  return (
    <>
      <p className="mb-6 text-sm text-black/55">
        {query ? `${matchingProducts.length} result${matchingProducts.length === 1 ? "" : "s"} for “${query}” · ` : ""}
        Showing {matchingProducts.length ? (page - 1) * CATALOG_PAGE_SIZE + 1 : 0}–{Math.min(page * CATALOG_PAGE_SIZE, matchingProducts.length)} of {matchingProducts.length} products
      </p>
      {matchingProducts.length > 0 ? (
        <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      ) : (
        <p role="status" className="py-16 text-center text-sm text-black/55">
          {query ? `No products match "${query}". Try another search.` : "No active products are available right now."}
        </p>
      )}
      <ProductPagination page={page} pageSize={CATALOG_PAGE_SIZE} totalItems={matchingProducts.length} pathname="/shop" query={query} />
    </>
  );
}

export default function ShopPage({ searchParams }: { searchParams: Promise<CatalogSearchParams> }) {
  return (
    <div className="mx-auto max-w-[1440px] px-5 py-12 lg:px-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#9a8050]">
            Lavante Cosmetics &amp; Grooming
          </p>
          <h1 className="mt-2 text-4xl font-semibold">Shop all essentials</h1>
          <p className="mt-2 text-sm text-black/55">Explore cosmetics and grooming, plus our curated footwear collection.</p>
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
      <div className="mb-8 flex flex-wrap items-center gap-3 border-y border-black/10 py-5">
        <span className="mr-1 text-xs font-bold uppercase tracking-wider text-black/50">Browse by category</span>
        <Link href="/cosmetics" className="bg-black px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white">Cosmetics &amp; Grooming</Link>
        <Link href="/footwear" className="border border-black/15 px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:border-black">Footwear</Link>
      </div>
      <Suspense fallback={<ProductGridSkeleton className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4" />}>
        <ShopProductGrid searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
