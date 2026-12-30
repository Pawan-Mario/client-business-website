export const OTHER_PRODUCT_VALUE = 'other' as const;

export type CatalogLocale = 'en' | 'hi' | 'fr' | 'ar' | 'ja' | 'de';
export type CatalogCategory = 'tropical-fruits' | 'citrus-fruits' | 'orchard-fruits' | 'vegetables';
import mangoImage from '@/assets/catalog/Mango.jpeg';
import chikooImage from '@/assets/catalog/Chikoo (Sapodilla).jpeg';
import guavaImage from '@/assets/catalog/Guava.jpg';
import custardAppleImage from '@/assets/catalog/Custard Apple.jpeg';
import greenGrapesImage from '@/assets/catalog/Green Grapes.webp';
import redGrapesImage from '@/assets/catalog/Red Grapes.webp';
import muskmelonImage from '@/assets/catalog/Muskmelon.jpeg';
import bananaImage from '@/assets/catalog/Green Banana.webp';
import pomegranateImage from '@/assets/catalog/Pomegranate.jpeg';
import appleImage from '@/assets/catalog/Apple.jpeg';
import boreImage from '@/assets/catalog/bore.jpeg';
import plumImage from '@/assets/catalog/Plums.jpeg';
import kiwiImage from '@/assets/catalog/kiwi.jpeg';
import orangeImage from '@/assets/catalog/orange.jpeg';
import mosambiImage from '@/assets/catalog/sweet lime.jpeg';
import lemonImage from '@/assets/catalog/Lemon.jpeg';
import chilliImage from '@/assets/catalog/green chilli.jpg';
import cauliflowerImage from '@/assets/catalog/Cauliflower.jpg';
import bottleGourdImage from '@/assets/catalog/Bottle Gourd (Dudhi).jpg';
import papdiImage from '@/assets/catalog/Papdi.webp';
import methiImage from '@/assets/catalog/Fenugreek Leaves (Methi).webp';
import yamImage from '@/assets/catalog/Elephant Foot Yam (Suran).jpg';
import onionImage from '@/assets/catalog/Onion.webp';
import garlicImage from '@/assets/catalog/Garlic.jpg';
import potatoImage from '@/assets/catalog/Potato.jpg';
import brinjalImage from '@/assets/catalog/Brinjal.webp';
import redCapsicumImage from '@/assets/catalog/Red Capsicum.jpg';
import greenCapsicumImage from '@/assets/catalog/Green Capsicum.jpeg';
import yellowCapsicumImage from '@/assets/catalog/Yellow Capsicum.jpg';
export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  category: CatalogCategory;
  image?: ImageMetadata;
  imagePath: string;
  alt: string;
  names: Record<CatalogLocale, string>;
}
const same = (name: string): Record<CatalogLocale, string> => ({ en:name, hi:name, fr:name, ar:name, ja:name, de:name });
import type { ImageMetadata } from 'astro';
const product = (id:string, slug:string, name:string, category:CatalogCategory, image:ImageMetadata | undefined, imagePath:string, alt:string, names= same(name)):CatalogProduct => ({id,slug,name,category,image,imagePath,alt,names});

export const productCatalog: CatalogProduct[] = [
  product('mango','fresh-mango','Mango','tropical-fruits',mangoImage,'Mango.jpeg','Fresh mangoes'),
  product('chikoo','chikoo','Chikoo (Sapodilla)','tropical-fruits',chikooImage,'Chikoo (Sapodilla).jpeg','Fresh chikoo (sapodilla)'),
  product('guava','fresh-guava','Guava','tropical-fruits',guavaImage,'Guava.jpg','Fresh guavas'),
  product('custard-apple','fresh-custard-apple','Custard Apple','tropical-fruits',custardAppleImage,'Custard Apple.jpeg','Fresh custard apples'),
  product('green-grapes','green-grapes','Green Grapes','tropical-fruits',greenGrapesImage,'Green Grapes.webp','Fresh green grapes'),
  product('red-grapes','red-grapes','Red Grapes','tropical-fruits',redGrapesImage,'Red Grapes.webp','Fresh red grapes'),
  product('muskmelon','muskmelon','Muskmelon','tropical-fruits',muskmelonImage,'Muskmelon.jpeg','Fresh muskmelon'),
  product('green-banana','green-banana','Green Banana','tropical-fruits',bananaImage,'Green Banana.webp','Fresh green banana'),
  product('pomegranate','fresh-pomegranate','Pomegranate','orchard-fruits',pomegranateImage,'Pomegranate.jpeg','Fresh pomegranates'),
  product('apple','fresh-apple','Apple','orchard-fruits',appleImage,'Apple.jpeg','Fresh apples'),
  product('apple-bore','apple-bore','Apple Bore','orchard-fruits',boreImage,'bore.jpeg','Fresh Apple Bore (Indian Jujube)'),
  product('plum','fresh-plum','Plum','orchard-fruits',plumImage,'Plums.jpeg','Fresh plums'),
  product('kiwi','fresh-kiwi','Kiwi','orchard-fruits',kiwiImage,'kiwi.jpeg','Fresh kiwi fruit'),
  product('orange','fresh-orange','Orange','citrus-fruits',orangeImage,'orange.jpeg','Fresh oranges'),
  product('mosambi','mosambi','Mosambi (Sweet Lime)','citrus-fruits',mosambiImage,'sweet lime.jpeg','Fresh mosambi (sweet lime)'),
  product('malta','malta','Malta','citrus-fruits',undefined,'unavailable','Malta image not supplied; product image pending'),
  product('lemon','lemon','Lemon','citrus-fruits',lemonImage,'Lemon.jpeg','Fresh lemons'),
  product('green-chilli','green-chilli','Green Chilli','vegetables',chilliImage,'green chilli.jpg','Fresh green chillies'),
  product('cauliflower','cauliflower','Cauliflower','vegetables',cauliflowerImage,'Cauliflower.jpg','Fresh cauliflower'),
  product('bottle-gourd','bottle-gourd','Bottle Gourd (Dudhi / Lauki)','vegetables',bottleGourdImage,'Bottle Gourd (Dudhi).jpg','Fresh bottle gourd (dudhi)'),
  product('papdi','papdi','Papdi (Indian Flat Beans)','vegetables',papdiImage,'Papdi.webp','Fresh papdi (Indian flat beans)'),
  product('fenugreek-leaves','fenugreek-leaves','Fenugreek Leaves (Methi)','vegetables',methiImage,'Fenugreek Leaves (Methi).webp','Fresh fenugreek leaves (methi)'),
  product('elephant-foot-yam','elephant-foot-yam','Elephant Foot Yam (Suran)','vegetables',yamImage,'Elephant Foot Yam (Suran).jpg','Fresh elephant foot yam (suran)'),
  product('onion','onion','Onion','vegetables',onionImage,'Onion.webp','Fresh onions'),
  product('garlic','garlic','Garlic','vegetables',garlicImage,'Garlic.jpg','Fresh garlic'),
  product('potato','potato','Potato','vegetables',potatoImage,'Potato.jpg','Fresh potatoes'),
  product('brinjal','brinjal','Brinjal (Eggplant)','vegetables',brinjalImage,'Brinjal.webp','Fresh brinjal (eggplant)'),
  product('red-capsicum','red-capsicum','Red Capsicum','vegetables',redCapsicumImage,'Red Capsicum.jpg','Fresh red capsicum'),
  product('green-capsicum','green-capsicum','Green Capsicum','vegetables',greenCapsicumImage,'Green Capsicum.jpeg','Fresh green capsicum'),
  product('yellow-capsicum','yellow-capsicum','Yellow Capsicum','vegetables',yellowCapsicumImage,'Yellow Capsicum.jpg','Fresh yellow capsicum'),
];

export const productBySlug = Object.fromEntries(productCatalog.map(item=>[item.slug,item])) as Record<string,CatalogProduct>;

export type ProductSlug = string;

export const productNameBySlug = Object.fromEntries(
  productCatalog.map(({ slug, name }) => [slug, name]),
) as Record<ProductSlug, string>;

export const validProductValues = [...productCatalog.map(({ slug }) => slug), OTHER_PRODUCT_VALUE] as const;
