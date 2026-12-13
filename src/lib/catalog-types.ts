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

export const formatNaira = (value: number) =>
  `₦${value.toLocaleString("en-NG", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
