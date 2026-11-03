import { NextRequest, NextResponse } from 'next/server';
import { CURRENCIES, getCurrencyForCountry } from '../../../lib/currency';
import { isIP } from 'node:net';

// Must never be cached at the edge/CDN: the answer is different for every visitor.
export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'private, no-store, max-age=0' };

function isPublicIp(ip: string) {
  if (!ip || isIP(ip) === 0) return false;
  const normalized = ip.toLowerCase().replace(/^\[|\]$/g, '');
  if (normalized === '::1' || normalized.startsWith('fc') || normalized.startsWith('fd') || normalized.startsWith('fe80:')) return false;
  if (/^(127\.|10\.|192\.168\.|169\.254\.)/.test(normalized)) return false;
  if (/^172\.(1[6-9]|2\d|3[01])\./.test(normalized)) return false;
  return true;
}

function getCountryCode(request: NextRequest) {
  const headers = [
    'x-vercel-ip-country',
    'cf-ipcountry',
    'x-country', // Netlify
    'cloudfront-viewer-country',
    'fastly-geoip-countrycode',
    'x-country-code',
  ];

  for (const header of headers) {
    const value = request.headers.get(header)?.trim().toUpperCase();
    if (value && /^[A-Z]{2}$/.test(value) && value !== 'XX' && value !== 'T1') return value;
  }

  return '';
}

export async function GET(request: NextRequest) {
  // Prefer single-client-IP headers added by the hosting proxy. Only trust
  // forwarded headers when the app is deployed behind a proxy that sets them.
  const ip = (
    request.headers.get('x-nf-client-connection-ip') ||
    request.headers.get('cf-connecting-ip') ||
    request.headers.get('x-forwarded-for')?.split(',')[0] ||
    ''
  ).trim();

  // 1. Country from hosting/CDN headers (Netlify, Vercel, Cloudflare, etc.)
  let countryCode = getCountryCode(request);

  // 2. Fallback: look up the VISITOR's ip (not the server's) when no header is present.
  if ((!countryCode || countryCode === 'XX') && isPublicIp(ip)) {
    try {
      const res = await fetch(`https://api.country.is/${encodeURIComponent(ip)}`, {
        next: { revalidate: 86400 },
      });
      if (res.ok) {
        const data = await res.json();
        if (data.country) countryCode = String(data.country).toUpperCase();
      }
    } catch {
      // ignore, fall through to default
    }
  }

  // 3. Manual override for QA / client demos, e.g. /api/geo?country=NG
  const override = request.nextUrl.searchParams.get('country');
  if (override && /^[A-Za-z]{2}$/.test(override)) countryCode = override.toUpperCase();

  // 4. Live exchange rates (USD base), refreshed hourly; built-in rates are the fallback
  const rates: Record<string, number> = {};
  for (const [code, config] of Object.entries(CURRENCIES)) rates[code] = config.defaultRate;

  try {
    const rateRes = await fetch('https://open.er-api.com/v6/latest/USD', {
      next: { revalidate: 3600 },
    });
    if (rateRes.ok) {
      const rateData = await rateRes.json();
      if (rateData?.rates) {
        for (const code of Object.keys(CURRENCIES)) {
          const r = rateData.rates[code];
          if (typeof r === 'number' && r > 0) rates[code] = r;
        }
      }
    }
  } catch {
    // keep defaults
  }

  const detected = countryCode ? getCurrencyForCountry(countryCode) : null;

  return NextResponse.json(
    { country: countryCode || null, currency: detected?.code || null, rates, base: 'USD' },
    { headers: NO_STORE }
  );
}
