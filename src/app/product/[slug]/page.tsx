import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCatalogProduct, getCatalogProducts } from "@/lib/catalog-server";
import { formatNaira } from "@/lib/catalog-types";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "@/components/AddToCartButton";
import { Share2, MessageCircle } from "lucide-react";
import WishlistButton from "@/components/WishlistButton";

export const instant = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  return product
    ? { title: product.name, description: product.description, openGraph: { title: product.name, description: product.description, images: [product.image] } }
    : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getCatalogProduct(slug);
  if (!product) notFound();

  const products = await getCatalogProducts();
  const related = products.filter((item) => item.department === product.department && item.id !== product.id).slice(0, 4);

  return (
    <>
      <div className="mx-auto max-w-[1440px] px-5 py-8 lg:px-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div className="grid gap-3 sm:grid-cols-2">
            {product.images.map((src, index) => (
              <div key={`${src}-${index}`} className="relative aspect-[4/5] bg-[#f2f2ef]">
                <Image src={src} alt={`${product.name} view ${index + 1}`} fill priority={index === 0} sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#9a8050]">{product.brand}</p>
            <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{product.name}</h1>
            <div className="mt-5 flex items-center gap-3 text-xl">
              <b>{formatNaira(product.sale_price ?? product.price)}</b>
              {product.sale_price && <s className="text-sm text-black/40">{formatNaira(product.price)}</s>}
            </div>
            <p className="mt-3 text-xs font-bold text-green-700">● In stock — {product.stock_count} available</p>

            {product.footwear_sizes && (
              <div className="mt-8">
                <div className="mb-3 flex justify-between text-sm"><b>Select UK size</b><Link href="/help" className="underline">Size guide</Link></div>
                <div className="grid grid-cols-6 gap-2">
                  {product.footwear_sizes.map((size) => <button key={size} className="h-12 border border-black/15 text-sm hover:border-black">{size}</button>)}
                </div>
              </div>
            )}

            <div className="mt-8">
              <AddToCartButton product={product} />
              <WishlistButton product={product} fullWidth />
            </div>

            <a href="https://wa.me/2348021622848?text=Hello%20Lavante!%20I%20want%20to%20order%20this%20product" target="_blank" className="mt-3 flex h-13 items-center justify-center gap-2 border border-[#25D366] text-xs font-bold uppercase tracking-wider text-[#168c43]"><MessageCircle size={18}/>Order via WhatsApp</a>

            <div className="mt-8 border-t border-black/10 pt-6">
              <h2 className="font-semibold">Description</h2>
              <p className="mt-3 text-sm leading-7 text-black/60">{product.description}</p>
              {product.volume && <p className="mt-4 text-sm"><b>Size:</b> {product.volume}</p>}
              {product.ingredients && <p className="mt-2 text-sm"><b>Ingredients:</b> {product.ingredients}</p>}
              <button className="mt-5 flex items-center gap-2 text-xs font-bold uppercase"><Share2 size={15}/> Share product</button>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1440px] px-5 pb-16 lg:px-10">
          <h2 className="mb-7 text-2xl font-semibold">You may also like</h2>
          <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => <ProductCard key={item.id} product={item} />)}
          </div>
        </section>
      )}
    </>
  );
}
