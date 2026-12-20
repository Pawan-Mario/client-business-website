/**
 * Backwards-compatible import for integrations that used the original example.
 * The production implementation lives in quote-handler.ts and is also exposed
 * by the Vercel function at /api/quote.
 */
export { handleQuoteRequest as handleEnquiry } from './quote-handler';
