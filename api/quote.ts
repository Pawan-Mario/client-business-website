import { handleQuoteRequest } from '../serverless/quote-handler';

export const maxDuration = 15;

export default {
  fetch: handleQuoteRequest,
};
