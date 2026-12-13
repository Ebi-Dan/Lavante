insert into public.products (
  name, slug, description, images, price, sale_price, department, subcategory,
  brand, stock_count, status, footwear_sizes, color, volume, skin_hair_tags, ingredients
) values
  (
    'Premium Court Sneaker', 'premium-court-sneaker',
    'Clean everyday sneaker with a premium low-profile silhouette.',
    array['https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85'],
    48000, null, 'footwear', 'Sneakers', 'Lavante', 20, 'active',
    array['40','41','42','43','44','45','46'], 'Red', null, null, null
  ),
  (
    'Black Executive Loafers', 'black-executive-loafers',
    'Polished slip-on loafers for modern formal and occasion wear.',
    array['https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85'],
    46500, 52000, 'footwear', 'Loafers & Slip-Ons', 'Lavante', 18, 'active',
    array['40','41','42','43','44','45','46'], 'Black', null, null, null
  ),
  (
    'Urban Chelsea Boots', 'urban-chelsea-boots',
    'Structured ankle boots with a durable sole and refined finish.',
    array['https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1200&q=85'],
    65000, null, 'footwear', 'Boots', 'Lavante', 12, 'active',
    array['40','41','42','43','44','45','46'], 'Brown', null, null, null
  ),
  (
    'Leather Weekend Sandals', 'leather-weekend-sandals',
    'Minimal leather sandals designed for relaxed warm-weather wear.',
    array['https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=1200&q=85'],
    35000, null, 'footwear', 'Sandals', 'Lavante', 14, 'active',
    array['40','41','42','43','44','45','46'], 'Tan', null, null, null
  ),
  (
    'Street Runner Trainers', 'street-runner-trainers',
    'Supportive performance-inspired trainers with street-ready styling.',
    array['https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=85'],
    56000, null, 'footwear', 'Trainers', 'Apex', 16, 'active',
    array['40','41','42','43','44','45','46'], 'White', null, null, null
  ),
  (
    'Minimal Suede Shoes', 'minimal-suede-shoes',
    'Soft suede casual shoes with a clean contemporary profile.',
    array['https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=1200&q=85'],
    44500, null, 'footwear', 'Casual Shoes', 'Urban Edit', 15, 'active',
    array['40','41','42','43','44','45','46'], 'Sand', null, null, null
  ),
  (
    'Retro Everyday Sneakers', 'retro-everyday-sneakers',
    'Retro-inspired everyday sneakers with cushioned comfort.',
    array['https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85'],
    52000, null, 'footwear', 'Sneakers', 'Urban Edit', 21, 'active',
    array['40','41','42','43','44','45','46'], 'Grey', null, null, null
  ),
  (
    'Midnight Leather Boots', 'midnight-leather-boots',
    'Confident midnight boots crafted for evening and everyday style.',
    array['https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85'],
    57500, null, 'footwear', 'Boots', 'Apex', 9, 'active',
    array['40','41','42','43','44','45','46'], 'Black', null, null, null
  ),
  (
    'Nourishing Beard Oil', 'nourishing-beard-oil',
    'Softens facial hair and conditions the skin beneath it.',
    array['https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1200&q=85'],
    16000, null, 'cosmetics', 'Beard Care', 'Lavante Groom', 32, 'active',
    null, null, '50ml', array['Dry','Normal'], 'Argan oil, jojoba oil'
  ),
  (
    'Daily Cleanser', 'daily-cleanser',
    'A gentle daily facial cleanser that removes buildup without over-drying.',
    array['https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=85'],
    15000, 18000, 'cosmetics', 'Skincare', 'Lavante Groom', 26, 'active',
    null, null, '150ml', array['All skin types'], 'Aloe vera, glycerin'
  ),
  (
    'Hydrating Face Moisturiser', 'hydrating-face-moisturiser',
    'Lightweight hydration for a smooth, balanced complexion.',
    array['https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=85'],
    22000, null, 'cosmetics', 'Skincare', 'Lavante Groom', 19, 'active',
    null, null, '60ml', array['Dry','Combination','Sensitive'], 'Hyaluronic acid, shea butter'
  ),
  (
    'Noir Reserve Eau de Parfum', 'noir-reserve-eau-de-parfum',
    'A confident woody fragrance with amber, cedar and smoked spice.',
    array['https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=85'],
    35000, null, 'cosmetics', 'Fragrance', 'Lavante Parfums', 8, 'active',
    null, null, '100ml', array['Woody','Amber','Evening'], 'Cedar, amber, spice'
  )
on conflict (slug) do nothing;
