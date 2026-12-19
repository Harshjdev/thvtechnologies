export const DEFAULT_RATES = {
  USD: 1,
  INR: 84.5,
  AED: 3.6725,
  GBP: 0.79,
  EUR: 0.92,
  CAD: 1.38,
  AUD: 1.52,
  SGD: 1.34,
}

export const COUNTRY_TO_CURRENCY = {
  US: 'USD',
  IN: 'INR',
  AE: 'AED',
  GB: 'GBP',
  CA: 'CAD',
  AU: 'AUD',
  SG: 'SGD',
  AT: 'EUR',
  BE: 'EUR',
  CY: 'EUR',
  DE: 'EUR',
  EE: 'EUR',
  ES: 'EUR',
  FI: 'EUR',
  FR: 'EUR',
  GR: 'EUR',
  HR: 'EUR',
  IE: 'EUR',
  IT: 'EUR',
  LT: 'EUR',
  LU: 'EUR',
  LV: 'EUR',
  MT: 'EUR',
  NL: 'EUR',
  PT: 'EUR',
  SI: 'EUR',
  SK: 'EUR',
}

const COUNTRY_NAMES = {
  US: 'United States',
  IN: 'India',
  AE: 'United Arab Emirates',
  GB: 'United Kingdom',
  CA: 'Canada',
  AU: 'Australia',
  SG: 'Singapore',
}

export function resolveCurrencyFromCountry(countryCode, apiCurrency, rates = DEFAULT_RATES) {
  const code = countryCode?.toUpperCase()
  if (code && COUNTRY_TO_CURRENCY[code]) return COUNTRY_TO_CURRENCY[code]
  const cur = apiCurrency?.toUpperCase()
  if (cur && rates[cur]) return cur
  return 'USD'
}

export function formatPrice(usdAmount, currencyCode = 'USD', rates = DEFAULT_RATES) {
  if (typeof usdAmount !== 'number' || Number.isNaN(usdAmount)) return 'Custom'
  const code = rates[currencyCode] ? currencyCode : 'USD'
  const rate = rates[code] || 1
  const converted = Math.round(usdAmount * rate)

  try {
    if (code === 'INR') {
      return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency: 'INR',
        maximumFractionDigits: 0,
      }).format(converted)
    }
    if (code === 'AED') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'AED',
        currencyDisplay: 'code',
        maximumFractionDigits: 0,
      }).format(converted)
    }
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
      maximumFractionDigits: 0,
    }).format(converted)
  } catch {
    return `${code} ${converted.toLocaleString('en-US')}`
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = 4500, externalSignal) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  const onAbort = () => controller.abort()
  externalSignal?.addEventListener('abort', onAbort)
  try {
    const res = await fetch(url, { signal: controller.signal, cache: 'no-store' })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    return await res.json()
  } finally {
    clearTimeout(timer)
    externalSignal?.removeEventListener('abort', onAbort)
  }
}

/** Detects visitor country/currency from IP using CORS-friendly HTTPS fallbacks. */
export async function fetchGeoInfo(signal) {
  const providers = [
    async () => {
      const d = await fetchJsonWithTimeout('https://ipapi.co/json/', 4500, signal)
      if (!d?.country_code) throw new Error('Missing country_code')
      return {
        countryCode: d.country_code.toUpperCase(),
        countryName: d.country_name || COUNTRY_NAMES[d.country_code.toUpperCase()] || d.country_code,
        apiCurrency: d.currency?.toUpperCase() || null,
      }
    },
    async () => {
      const d = await fetchJsonWithTimeout('https://ipwho.is/', 4500, signal)
      if (!d?.success || !d?.country_code) throw new Error('ipwho lookup failed')
      return {
        countryCode: d.country_code.toUpperCase(),
        countryName: d.country || COUNTRY_NAMES[d.country_code.toUpperCase()] || d.country_code,
        apiCurrency: d.currency?.code?.toUpperCase() || null,
      }
    },
    async () => {
      const d = await fetchJsonWithTimeout('https://api.country.is/', 4500, signal)
      if (!d?.country) throw new Error('country.is missing country')
      const cc = d.country.toUpperCase()
      return {
        countryCode: cc,
        countryName: COUNTRY_NAMES[cc] || cc,
        apiCurrency: null,
      }
    },
  ]

  for (const lookup of providers) {
    if (signal?.aborted) break
    try {
      return await lookup()
    } catch {
      // Try next provider
    }
  }
  return { countryCode: 'US', countryName: null, apiCurrency: 'USD' }
}

/** Fetches live USD exchange rates; falls back to static defaults if offline. */
export async function fetchUsdRates(signal) {
  try {
    const d = await fetchJsonWithTimeout('https://open.er-api.com/v6/latest/USD', 4500, signal)
    if (d?.result === 'success' && d?.rates && typeof d.rates.INR === 'number') {
      return { rates: { ...DEFAULT_RATES, ...d.rates }, isLive: true }
    }
  } catch {
    // Fallback to DEFAULT_RATES
  }
  return { rates: DEFAULT_RATES, isLive: false }
}
