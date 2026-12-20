import { company } from '@/data/company';

export type SeoInput = {
  title: string;
  description: string;
  pathname: string;
  image?: string;
  noindex?: boolean;
};

export function buildSeo(input: SeoInput) {
  const canonical = new URL(input.pathname, company.siteUrl).toString();
  return { ...input, canonical, fullTitle: input.title.includes(company.name) ? input.title : `${input.title} | ${company.name}` };
}
