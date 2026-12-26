This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Supabase setup

1. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the Supabase SQL Editor.
2. Add the project URL and anon/publishable key to `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
   ```

3. Restart the Next.js development server after changing environment variables.

## Loading sample products

The schema creates the product table, but sample products are inserted separately. To load 12 placeholder products with Unsplash images, open [`supabase/seed_products.sql`](./supabase/seed_products.sql) in the Supabase SQL Editor and run its contents. It only inserts products whose slugs are not already present, so rerunning it will not overwrite products you have edited.

## Adding products

Products are read from `public.products`. In Supabase, open **Table Editor → products → Insert row** (or run an insert in the SQL Editor). Fill in the required product fields:

- `name`, `slug` (unique, lowercase words separated by hyphens), `price` (number in naira), `department` (`footwear` or `cosmetics`), and `subcategory`.
- Set `status` to `active` for the item to appear on the site. `draft` and `out_of_stock` items are not listed.
- Add image URLs to `images`, which is a text array. Use publicly accessible HTTPS image URLs. Supabase Storage images must be in a public bucket; the site accepts public Supabase Storage URLs and Unsplash URLs.
- Optional fields include `description`, `sale_price`, `brand`, `stock_count`, `footwear_sizes`, `color`, `volume`, `skin_hair_tags`, and `ingredients`. `price` is the regular price; leave `sale_price` blank (NULL) when the product is not on sale. Do not enter `0` for a missing sale price.

Example SQL for a footwear product:

```sql
insert into public.products (
  name, slug, description, images, price, department, subcategory,
  brand, stock_count, status, footwear_sizes, color
) values (
  'Everyday Leather Sneaker',
  'everyday-leather-sneaker',
  'A versatile leather sneaker for daily wear.',
  array['https://your-project.supabase.co/storage/v1/object/public/products/everyday-sneaker.jpg'],
  72000,
  'footwear',
  'Sneakers',
  'Lavante',
  8,
  'active',
  array['40', '41', '42', '43'],
  'White'
);
```

The site reads active products from Supabase on each page request. Refresh the page after saving a product to see it. Product slugs become their URLs at `/product/your-product-slug`. Ensure the `slug` is unique.

If the site cannot read products and the server reports `permission denied for table products`, run this in the Supabase SQL Editor (do not rerun the full schema on an existing store):

```sql
grant select on table public.products to anon, authenticated;
```

The existing row-level security policy still limits public reads to products with `status = 'active'`.

## Password recovery setup

The account page sends reset links through Supabase Auth. Set `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in your hosting provider before building the production site. In **Authentication → URL Configuration**, add your site’s account URL as an allowed redirect, for example `http://localhost:3000/account?mode=reset` for local testing and `https://your-domain.com/account?mode=reset` for production. Configure Supabase Auth email delivery so customers can receive the link.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
