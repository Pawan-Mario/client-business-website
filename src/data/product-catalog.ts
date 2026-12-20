export const OTHER_PRODUCT_VALUE = 'other' as const;

export const productCatalog = [
  { id: 'mango', slug: 'fresh-mango', name: 'Fresh Mango' },
  { id: 'orange', slug: 'fresh-orange', name: 'Fresh Orange' },
  { id: 'lime', slug: 'fresh-lime', name: 'Fresh Lime' },
  { id: 'guava', slug: 'fresh-guava', name: 'Fresh Guava' },
  { id: 'custard-apple', slug: 'fresh-custard-apple', name: 'Fresh Custard Apple' },
  { id: 'apple', slug: 'fresh-apple', name: 'Fresh Apple' },
  { id: 'plum', slug: 'fresh-plum', name: 'Fresh Plum' },
  { id: 'kiwi', slug: 'fresh-kiwi', name: 'Fresh Kiwi' },
  { id: 'pomegranate', slug: 'fresh-pomegranate', name: 'Fresh Pomegranate' },
] as const;

export type ProductSlug = (typeof productCatalog)[number]['slug'];

export const productNameBySlug = Object.fromEntries(
  productCatalog.map(({ slug, name }) => [slug, name]),
) as Record<ProductSlug, string>;

export const validProductValues = [
  ...productCatalog.map(({ slug }) => slug),
  OTHER_PRODUCT_VALUE,
] as const;
