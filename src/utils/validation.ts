import { z } from 'zod';
import { OTHER_PRODUCT_VALUE, validProductValues } from '../data/product-catalog';

const cleanText = (maximum: number) => z.string().trim().max(maximum).refine(
  (value) => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(value),
  'Invalid characters detected',
);

export const enquirySchema = z.object({
  product: z.enum(validProductValues, { error: 'Select a valid product' }),
  customProductName: cleanText(120).optional().default(''),
  quantity: cleanText(40).optional().default(''),
  quantityUnit: z.enum(['', 'MT', 'KG', 'Containers', 'Units']).optional().default(''),
  destinationCountry: cleanText(100).pipe(z.string().min(2, 'Destination country is required')),
  packaging: z.enum(['Bulk packaging', 'Retail packaging', 'Private label', 'Not sure']).optional().default('Not sure'),
  shippingTerms: z.enum(['FOB', 'CFR', 'CIF', 'Not sure']).optional().default('Not sure'),
  fullName: cleanText(100).pipe(z.string().min(2, 'Full name is required')),
  companyName: cleanText(120).optional().default(''),
  email: z.string().trim().max(254).email('Enter a valid email address').refine((value) => !/[\r\n]/.test(value), 'Invalid email address'),
  phone: cleanText(30).pipe(z.string().min(7, 'Phone or WhatsApp number is required')),
  requirement: cleanText(3000).pipe(z.string().min(10, 'Please provide at least 10 characters')),
  website: z.string().max(0, 'Spam detected').optional().default(''),
  websiteLanguage: z.enum(['en', 'hi', 'fr', 'ar', 'ja', 'de']).default('en'),
  sourcePage: z.string().trim().max(500).regex(/^\/[\w\-./%]*$/, 'Invalid source page'),
  submissionId: z.string().uuid('Invalid submission identifier'),
}).superRefine((value, context) => {
  if (value.product === OTHER_PRODUCT_VALUE && value.customProductName.length < 2) {
    context.addIssue({ code: 'custom', path: ['customProductName'], message: 'Specify the product name' });
  }
  if (value.product !== OTHER_PRODUCT_VALUE && value.customProductName) {
    context.addIssue({ code: 'custom', path: ['customProductName'], message: 'Custom product is only accepted for Other / Not Listed' });
  }
});

export type EnquiryInput = z.infer<typeof enquirySchema>;
