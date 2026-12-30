import crypto from 'node:crypto';
import nodemailer from 'nodemailer';
import { z } from 'zod';
import { OTHER_PRODUCT_VALUE, productNameBySlug } from '../src/data/product-catalog';
import { enquirySchema, type EnquiryInput } from '../src/utils/validation';

const MAX_BODY_BYTES = 32 * 1024;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 10 * 60 * 1000;

const rateBuckets = new Map<string, number[]>();
const submissionTokens = new Map<string, number>();

const smtpEnvironmentSchema = z.object({
  SMTP_HOST: z.string().trim().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_SECURE: z.string().trim().transform((value) => value.toLowerCase() === 'true'),
  SMTP_USER: z.string().trim().email(),
  SMTP_PASS: z.string().min(8),
  MAIL_FROM_NAME: z.string().trim().min(1).max(100),
  MAIL_FROM: z.string().trim().email(),
  MAIL_TO: z.string().trim().email(),
  FORM_ALLOWED_ORIGIN: z.string().trim().optional().default(''),
});

type SmtpEnvironment = z.infer<typeof smtpEnvironmentSchema>;

function json(payload: Record<string, unknown>, status: number, origin?: string) {
  const headers = new Headers({
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
  });
  if (origin) {
    headers.set('Access-Control-Allow-Origin', origin);
    headers.set('Vary', 'Origin');
  }
  return new Response(JSON.stringify(payload), { status, headers });
}

function requestOrigin(request: Request) {
  const host = request.headers.get('x-forwarded-host') || request.headers.get('host');
  const protocol = request.headers.get('x-forwarded-proto') || new URL(request.url).protocol.replace(':', '');
  return host ? `${protocol}://${host}` : new URL(request.url).origin;
}

function validateOrigin(request: Request, environment: SmtpEnvironment) {
  const origin = request.headers.get('origin');
  if (!origin) return null;
  const configured = environment.FORM_ALLOWED_ORIGIN.split(',').map((value) => value.trim()).filter(Boolean);
  const allowed = new Set([requestOrigin(request), ...configured]);
  return allowed.has(origin) ? origin : null;
}

function clientIdentifier(request: Request) {
  return request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('x-real-ip')?.trim()
    || 'unknown';
}

function isRateLimited(identifier: string, now: number) {
  const recent = (rateBuckets.get(identifier) || []).filter((timestamp) => now - timestamp < RATE_WINDOW_MS);
  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    rateBuckets.set(identifier, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(identifier, recent);
  return false;
}

function reserveSubmission(token: string, now: number) {
  for (const [key, timestamp] of submissionTokens) {
    if (now - timestamp >= DUPLICATE_WINDOW_MS) submissionTokens.delete(key);
  }
  if (submissionTokens.has(token)) return false;
  submissionTokens.set(token, now);
  return true;
}

function escapeHtml(value: string) {
  return value.replace(/[&<>'"]/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;',
  })[character] || character);
}

function display(value: string | undefined) {
  return value?.trim() || 'Not provided';
}

function headerSafe(value: string) {
  return value.replace(/[\r\n]+/g, ' ').trim().slice(0, 150);
}

function referenceId(date: Date) {
  const day = date.toISOString().slice(0, 10).replaceAll('-', '');
  return `MGE-${day}-${crypto.randomBytes(4).toString('hex').toUpperCase()}`;
}

function resolvedProduct(data: EnquiryInput) {
  return data.product === OTHER_PRODUCT_VALUE
    ? data.customProductName.trim() || undefined
    : productNameBySlug[data.product];
}

function emailRows(rows: Array<[string, string | undefined]>) {
  return rows.map(([label, value]) => `<tr><td style="padding:10px 12px;border-bottom:1px solid #e5eaf0;color:#64748b;width:38%;vertical-align:top">${escapeHtml(label)}</td><td style="padding:10px 12px;border-bottom:1px solid #e5eaf0;color:#15253a;font-weight:600;white-space:pre-wrap">${escapeHtml(display(value))}</td></tr>`).join('');
}

function buildEmail(data: EnquiryInput, productName: string, submittedAt: Date, enquiryReference: string) {
  const customerRows: Array<[string, string | undefined]> = [
    ['Full Name', data.fullName], ['Company Name', data.companyName], ['Email Address', data.email],
    ['Phone / WhatsApp Number', data.phone], ['Destination Country', data.destinationCountry],
  ];
  const productRows: Array<[string, string | undefined]> = [
    ['Selected Product', data.product === OTHER_PRODUCT_VALUE ? 'Other / Not Listed' : productName],
    ['Custom Product Name', data.product === OTHER_PRODUCT_VALUE ? data.customProductName : 'Not applicable'],
    ['Required Quantity', data.quantity], ['Quantity Unit', data.quantityUnit],
    ['Packaging Preference', data.packaging], ['Shipping Terms', data.shippingTerms],
    ['Additional Requirement Details', data.requirement],
  ];
  const submissionRows: Array<[string, string | undefined]> = [
    ['Submission Date and Time', submittedAt.toISOString()], ['Website Language', data.websiteLanguage],
    ['Source Page', data.sourcePage], ['Enquiry Reference ID', enquiryReference],
  ];
  const section = (title: string, rows: Array<[string, string | undefined]>) => `<h2 style="margin:28px 0 10px;color:#07266c;font-size:17px;letter-spacing:.04em">${title}</h2><table role="presentation" style="width:100%;border-collapse:collapse;border:1px solid #e5eaf0;border-radius:8px;overflow:hidden">${emailRows(rows)}</table>`;
  const html = `<!doctype html><html><body style="margin:0;padding:0;background:#f7f9f5;font-family:Arial,sans-serif;color:#15253a"><div style="padding:28px 12px"><div style="max-width:680px;margin:auto;background:#fff;border:1px solid #e5eaf0;border-radius:12px;overflow:hidden"><div style="padding:25px 28px;background:#061b4f;border-bottom:5px solid #57c900"><div style="color:#8ee65f;font-size:12px;font-weight:700;letter-spacing:.12em">NEW PRODUCT ENQUIRY</div><h1 style="margin:8px 0 0;color:#fff;font-size:24px">Mahakal Global Exim</h1></div><div style="padding:26px 28px"><p style="margin:0;line-height:1.6">A new quote request has been received through the Mahakal Global Exim website.</p>${section('CUSTOMER DETAILS', customerRows)}${section('PRODUCT REQUIREMENTS', productRows)}${section('SUBMISSION INFORMATION', submissionRows)}<p style="margin:28px 0 0;padding:16px;border-left:4px solid #57c900;background:#f2f8ef;color:#42556b;line-height:1.55">This enquiry was submitted through the official Mahakal Global Exim website.</p></div></div></div></body></html>`;
  const textSection = (title: string, rows: Array<[string, string | undefined]>) => `${title}\n${rows.map(([label, value]) => `${label}: ${display(value)}`).join('\n')}`;
  const text = `NEW PRODUCT ENQUIRY\n\nA new quote request has been received through the Mahakal Global Exim website.\n\n${textSection('CUSTOMER DETAILS', customerRows)}\n\n${textSection('PRODUCT REQUIREMENTS', productRows)}\n\n${textSection('SUBMISSION INFORMATION', submissionRows)}\n\nThis enquiry was submitted through the official Mahakal Global Exim website.`;
  return { productName, html, text };
}

async function parseBody(request: Request) {
  const contentLength = Number(request.headers.get('content-length') || '0');
  if (contentLength > MAX_BODY_BYTES) throw new Error('PAYLOAD_TOO_LARGE');
  if (!request.headers.get('content-type')?.toLowerCase().includes('application/json')) throw new Error('INVALID_CONTENT_TYPE');
  const raw = await request.text();
  if (Buffer.byteLength(raw, 'utf8') > MAX_BODY_BYTES) throw new Error('PAYLOAD_TOO_LARGE');
  try { return JSON.parse(raw) as unknown; } catch { throw new Error('INVALID_JSON'); }
}

export async function handleQuoteRequest(request: Request): Promise<Response> {
  if (request.method !== 'POST') return json({ ok: false, error: 'Method not allowed' }, 405);

  const environmentResult = smtpEnvironmentSchema.safeParse(process.env);
  if (!environmentResult.success) return json({ ok: false, error: 'Email service is not configured' }, 503);
  const environment = environmentResult.data;
  const origin = validateOrigin(request, environment);
  if (!origin) return json({ ok: false, error: 'Request origin is not allowed' }, 403);

  const now = Date.now();
  if (isRateLimited(clientIdentifier(request), now)) return json({ ok: false, error: 'Too many requests. Please try again later.' }, 429, origin);

  let body: unknown;
  try { body = await parseBody(request); }
  catch (error) {
    const code = error instanceof Error ? error.message : '';
    if (code === 'PAYLOAD_TOO_LARGE') return json({ ok: false, error: 'Request is too large' }, 413, origin);
    return json({ ok: false, error: 'Invalid request' }, 400, origin);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fields = Object.fromEntries(parsed.error.issues.map((issue) => [String(issue.path[0] || 'form'), issue.message]));
    return json({ ok: false, error: 'Validation failed', fields }, 422, origin);
  }
  const productName = resolvedProduct(parsed.data);
  if (!productName) {
    return json({ ok: false, error: 'Validation failed', fields: { product: 'Select a valid product' } }, 422, origin);
  }
  if (parsed.data.website) return json({ ok: false, error: 'Invalid submission' }, 400, origin);
  if (!reserveSubmission(parsed.data.submissionId, now)) return json({ ok: false, error: 'Duplicate submission' }, 409, origin);

  const submittedAt = new Date(now);
  const enquiryReference = referenceId(submittedAt);
  const email = buildEmail(parsed.data, productName, submittedAt, enquiryReference);
  const transporter = nodemailer.createTransport({
    host: environment.SMTP_HOST,
    port: environment.SMTP_PORT,
    secure: environment.SMTP_SECURE,
    auth: { user: environment.SMTP_USER, pass: environment.SMTP_PASS },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  });

  try {
    const result = await transporter.sendMail({
      from: { name: `${environment.MAIL_FROM_NAME} — Website Enquiry`, address: environment.MAIL_FROM },
      to: environment.MAIL_TO,
      replyTo: parsed.data.email,
      subject: `New Quote Request | Mahakal Global Exim | ${headerSafe(email.productName)}`,
      html: email.html,
      text: email.text,
    });
    if (!result.accepted.length) throw new Error('SMTP_REJECTED');
    return json({ ok: true, referenceId: enquiryReference }, 200, origin);
  } catch {
    submissionTokens.delete(parsed.data.submissionId);
    return json({ ok: false, error: 'Unable to send enquiry' }, 502, origin);
  }
}
