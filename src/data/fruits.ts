import type { ImageMetadata } from 'astro';
import apple from '@/assets/fruits/fresh-apple.jpeg';
import custardApple from '@/assets/fruits/fresh-custard-apple.jpeg';
import guava from '@/assets/fruits/fresh-guava.jpeg';
import kiwi from '@/assets/fruits/fresh-kiwi.jpeg';
import lime from '@/assets/fruits/fresh-lime.jpeg';
import mango from '@/assets/fruits/fresh-mango.jpeg';
import orange from '@/assets/fruits/fresh-orange.jpeg';
import plum from '@/assets/fruits/fresh-plum.jpeg';
import pomegranate from '@/assets/fruits/fresh-pomegranate.jpeg';
import type { Locale } from '@/i18n/config';
import { productCatalog } from '@/data/product-catalog';

export type FruitCategorySlug = 'tropical-fruits' | 'citrus-fruits' | 'orchard-fruits';
type LocalizedText = Record<Locale, string>;

export interface FruitProduct {
  id: string;
  slug: string;
  name: string;
  category: FruitCategorySlug;
  image: ImageMetadata;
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
  'tropical-fruits': { en:'Tropical Fruits', hi:'उष्णकटिबंधीय फल', fr:'Fruits tropicaux', ar:'فواكه استوائية', ja:'トロピカルフルーツ', de:'Tropische Früchte' },
  'citrus-fruits': { en:'Citrus Fruits', hi:'खट्टे फल', fr:'Agrumes', ar:'حمضيات', ja:'柑橘類', de:'Zitrusfrüchte' },
  'orchard-fruits': { en:'Orchard Fruits', hi:'बाग़ के फल', fr:'Fruits du verger', ar:'فواكه البساتين', ja:'果樹園の果物', de:'Obstgartenfrüchte' },
};

const names: Record<string, LocalizedText> = {
  mango:{en:'Fresh Mango',hi:'ताज़ा आम',fr:'Mangue fraîche',ar:'مانجو طازجة',ja:'フレッシュマンゴー',de:'Frische Mango'},
  orange:{en:'Fresh Orange',hi:'ताज़ा संतरा',fr:'Orange fraîche',ar:'برتقال طازج',ja:'フレッシュオレンジ',de:'Frische Orange'},
  lime:{en:'Fresh Lime',hi:'ताज़ा नींबू',fr:'Citron vert frais',ar:'ليمون أخضر طازج',ja:'フレッシュライム',de:'Frische Limette'},
  guava:{en:'Fresh Guava',hi:'ताज़ा अमरूद',fr:'Goyave fraîche',ar:'جوافة طازجة',ja:'フレッシュグアバ',de:'Frische Guave'},
  'custard-apple':{en:'Fresh Custard Apple',hi:'ताज़ा सीताफल',fr:'Pomme cannelle fraîche',ar:'قشطة طازجة',ja:'フレッシュカスタードアップル',de:'Frischer Zimtapfel'},
  apple:{en:'Fresh Apple',hi:'ताज़ा सेब',fr:'Pomme fraîche',ar:'تفاح طازج',ja:'フレッシュアップル',de:'Frischer Apfel'},
  plum:{en:'Fresh Plum',hi:'ताज़ा आलूबुखारा',fr:'Prune fraîche',ar:'برقوق طازج',ja:'フレッシュプラム',de:'Frische Pflaume'},
  kiwi:{en:'Fresh Kiwi',hi:'ताज़ा कीवी',fr:'Kiwi frais',ar:'كيوي طازج',ja:'フレッシュキウイ',de:'Frische Kiwi'},
  pomegranate:{en:'Fresh Pomegranate',hi:'ताज़ा अनार',fr:'Grenade fraîche',ar:'رمان طازج',ja:'フレッシュザクロ',de:'Frischer Granatapfel'},
};

function fruit(id:string, slug:string, category:FruitCategorySlug, image:ImageMetadata, alt:string): FruitProduct {
  const name=names[id]!;
  return {
    id, slug, name:name.en, category, image, alt, imageAlt:alt,
    shortDescription:`Draft fresh-fruit catalog entry for ${name.en.replace('Fresh ','').toLowerCase()}. Variety, grade, seasonality, packing, and availability require written confirmation.`,
    seoTitle:`${name.en} Export Enquiry from India`,
    seoDescription:`Request verified sourcing and packaging information for ${name.en.toLowerCase()} from Mahakal Global Exim. Availability and specifications require confirmation.`,
    localizedName:name, localizedCategory:categoryNames[category], featured:true, draft:true,
    specifications:[{label:'Variety / grade',value:'Buyer requirement and availability to be confirmed'},{label:'Seasonality',value:'To be confirmed'}],
    packaging:['Fresh-fruit export packaging — subject to product and buyer requirements'],
  };
}

const fruitDetails:Record<string,{category:FruitCategorySlug;image:ImageMetadata;alt:string}>={
  mango:{category:'tropical-fruits',image:mango,alt:'Fresh green mangoes packed in a ventilated carton'},
  orange:{category:'citrus-fruits',image:orange,alt:'Fresh oranges arranged in a produce tray'},
  lime:{category:'citrus-fruits',image:lime,alt:'Fresh green limes prepared for produce packing'},
  guava:{category:'tropical-fruits',image:guava,alt:'Fresh guavas protected with individual foam sleeves'},
  'custard-apple':{category:'tropical-fruits',image:custardApple,alt:'Fresh custard apples arranged in protective packaging'},
  apple:{category:'orchard-fruits',image:apple,alt:'Fresh red apples arranged for wholesale handling'},
  plum:{category:'orchard-fruits',image:plum,alt:'Fresh plums arranged in a wholesale produce tray'},
  kiwi:{category:'orchard-fruits',image:kiwi,alt:'Fresh kiwi fruit in retail-ready produce packs'},
  pomegranate:{category:'orchard-fruits',image:pomegranate,alt:'Fresh pomegranates arranged in produce crates'},
};

export const fruitProducts: FruitProduct[] = productCatalog.map(({id,slug})=>{
  const details=fruitDetails[id]!;
  return fruit(id,slug,details.category,details.image,details.alt);
});

export const fruitCategories = (['tropical-fruits','citrus-fruits','orchard-fruits'] as const).map((slug) => {
  const representative=fruitProducts.find((product)=>product.category===slug)!;
  const descriptions:Record<FruitCategorySlug,string>={
    'tropical-fruits':'Fresh mango, guava, and custard apple shown as draft catalog products pending availability confirmation.',
    'citrus-fruits':'Fresh orange and lime shown as draft catalog products pending grade and season confirmation.',
    'orchard-fruits':'Fresh apple, plum, kiwi, and pomegranate shown as draft catalog products pending availability confirmation.',
  };
  return { slug, title:categoryNames[slug].en, localizedTitle:categoryNames[slug], description:descriptions[slug], image:representative.image, alt:representative.alt };
});

export function localizeFruit(product:FruitProduct, locale:Locale) {
  return { name:product.localizedName[locale], category:product.localizedCategory[locale] };
}
