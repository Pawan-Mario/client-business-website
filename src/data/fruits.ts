import type { ImageMetadata } from 'astro';
import type { Locale } from '@/i18n/config';
import { productCatalog, type CatalogCategory, type CatalogLocale } from '@/data/product-catalog';

export type FruitCategorySlug = CatalogCategory;
type LocalizedText = Record<CatalogLocale, string>;

export interface FruitProduct {
  id: string;
  slug: string;
  name: string;
  category: FruitCategorySlug;
  image?: ImageMetadata;
  alt: string;
  imageAlt: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  localizedName: LocalizedText;
  localizedCategory: LocalizedText;
  featured: boolean;
  draft: true;
  specifications: { label: string; value: string }[];
  packaging: string[];
}

const categoryNames: Record<FruitCategorySlug, LocalizedText> = {
  'tropical-fruits': { en: 'Tropical Fruits', hi: 'उष्णकटिबंधीय फल', fr: 'Fruits tropicaux', ar: 'فواكه استوائية', ja: 'トロピカルフルーツ', de: 'Tropische Früchte' },
  'citrus-fruits': { en: 'Citrus Fruits', hi: 'खट्टे फल', fr: 'Agrumes', ar: 'حمضيات', ja: '柑橘類', de: 'Zitrusfrüchte' },
  'orchard-fruits': { en: 'Orchard Fruits', hi: 'बाग़ के फल', fr: 'Fruits du verger', ar: 'فواكه البساتين', ja: '果樹園の果物', de: 'Obstgartenfrüchte' },
  vegetables: { en: 'Fresh Vegetables', hi: 'ताज़ी सब्ज़ियाँ', fr: 'Légumes frais', ar: 'خضروات طازجة', ja: '新鮮な野菜', de: 'Frisches Gemüse' },
};

const categoryDescriptions: Record<FruitCategorySlug, string> = {
  'tropical-fruits': 'Fresh tropical fruit products listed for buyer enquiries; availability and specifications require confirmation.',
  'citrus-fruits': 'Fresh citrus products listed for buyer enquiries; availability and specifications require confirmation.',
  'orchard-fruits': 'Orchard fruit products listed for buyer enquiries; availability and specifications require confirmation.',
  vegetables: 'Fresh vegetable products listed for buyer enquiries; availability and specifications require confirmation.',
};

export const fruitProducts: FruitProduct[] = productCatalog.map((item) => ({
  ...item,
  imageAlt: item.alt,
  shortDescription: `Draft product listing for ${item.name}. Product grade, season, packaging, and availability require confirmation.`,
  seoTitle: `${item.name} Export Enquiry from India`,
  seoDescription: `Request sourcing and packaging information for ${item.name} from Mahakal Global Exim. Availability and specifications require confirmation.`,
  localizedName: item.names,
  localizedCategory: categoryNames[item.category],
  featured: true,
  draft: true,
  specifications: [{ label: 'Product details', value: 'Buyer requirement and availability to be confirmed' }],
  packaging: ['Subject to product and buyer requirements'],
}));

export const fruitCategories = (Object.keys(categoryNames) as FruitCategorySlug[]).map((slug) => {
  const representative = fruitProducts.find((product) => product.category === slug && product.image);
  return {
    slug,
    title: categoryNames[slug].en,
    localizedTitle: categoryNames[slug],
    description: categoryDescriptions[slug],
    image: representative?.image,
    alt: representative?.alt ?? `${categoryNames[slug].en} product image pending`,
  };
});

export function localizeFruit(product: FruitProduct, locale: Locale) {
  return { name: product.localizedName[locale], category: product.localizedCategory[locale] };
}
