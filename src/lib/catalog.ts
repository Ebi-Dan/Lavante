import { supabase } from "@/lib/supabase";

export type CatalogProduct = {
  id: string;
  name: string;
  slug: string;
  department: "footwear" | "cosmetics";
  subcategory: string;
  price: number;
  sale_price?: number | null;
  brand: string;
  image: string;
  images: string[];
  description: string;
  stock_count: number;
  status: "active" | "draft" | "out_of_stock";
  footwear_sizes?: string[];
  color?: string;
  volume?: string;
  skin_hair_tags?: string[];
  ingredients?: string;
};

const seed: CatalogProduct[] = [
  ["footwear","Sneakers","Premium Court Sneaker","₦48000","https://images.unsplash.com/photo-1542291026-7eec264c27ff"],["footwear","Loafers & Slip-Ons","Black Executive Loafers","₦46500","https://images.unsplash.com/photo-1614252369475-531eba835eb1"],["footwear","Boots","Urban Chelsea Boots","₦65000","https://images.unsplash.com/photo-1520639888713-7851133b1ed0"],["footwear","Sandals","Leather Weekend Sandals","₦35000","https://images.unsplash.com/photo-1603487742131-4160ec999306"],["footwear","Trainers","Street Runner Trainers","₦56000","https://images.unsplash.com/photo-1608231387042-66d1773070a5"],["footwear","Casual Shoes","Minimal Suede Shoes","₦44500","https://images.unsplash.com/photo-1533867617858-e7b97e060509"],["footwear","Sneakers","Retro Everyday Sneakers","₦52000","https://images.unsplash.com/photo-1549298916-b41d501d3772"],["footwear","Boots","Midnight Leather Boots","₦57500","https://images.unsplash.com/photo-1608256246200-53e635b5b65f"],["cosmetics","Beard Care","Nourishing Beard Oil","₦16000","https://images.unsplash.com/photo-1621607512214-68297480165e"],["cosmetics","Skincare","Daily Cleanser","₦15000","https://images.unsplash.com/photo-1556228578-8c89e6adf883"],["cosmetics","Skincare","Hydrating Face Moisturiser","₦22000","https://images.unsplash.com/photo-1571781926291-c477ebfd024b"],["cosmetics","Fragrance","Noir Reserve Eau de Parfum","₦35000","https://images.unsplash.com/photo-1547887537-6158d64c35b3"]
].map((row, index) => {
  const [department, subcategory, name, priceText, image] = row as [CatalogProduct["department"],string,string,string,string];
  const price = Number(priceText.replace("₦", ""));
  return { id:String(index+1), name, slug:name.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,""), department, subcategory, price, brand:department=== "footwear" ? "Lavante" : "Lavante Groom", image:`${image}?auto=format&fit=crop&w=900&q=85`, images:[`${image}?auto=format&fit=crop&w=1200&q=85`], description:"A premium Lavante essential selected for quality, comfort and modern style.", stock_count:20-index, status:"active", footwear_sizes:department=== "footwear" ? ["40","41","42","43","44","45","46"] : undefined, volume:department=== "cosmetics" ? (index===8 ? "50ml" : index===11 ? "100ml" : "60ml") : undefined, skin_hair_tags:department=== "cosmetics" ? ["All skin types"] : undefined };
});

export async function getCatalogProducts(): Promise<CatalogProduct[]> {
  if (!supabase) return seed;
  const { data, error } = await supabase.from("products").select("*").eq("status","active").order("created_at", { ascending:false });
  if (error || !data?.length) return seed;
  return data.map((row: any) => ({
    id:String(row.id), name:row.name, slug:row.slug, department:row.department, subcategory:row.subcategory,
    price:Number(row.price), sale_price:row.sale_price ? Number(row.sale_price) : null, brand:row.brand || "Lavante",
    image:row.images?.[0] || "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    images:row.images?.length ? row.images : ["https://images.unsplash.com/photo-1542291026-7eec264c27ff"],
    description:row.description || "Premium Lavante essential.", stock_count:row.stock_count ?? 0, status:row.status,
    footwear_sizes:row.footwear_sizes, color:row.color, volume:row.volume, skin_hair_tags:row.skin_hair_tags, ingredients:row.ingredients,
  }));
}

export async function getCatalogProduct(slug:string) {
  const products=await getCatalogProducts();
  return products.find((product)=>product.slug===slug) ?? null;
}

export const formatNaira=(value:number)=>`₦${value.toLocaleString("en-NG",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
