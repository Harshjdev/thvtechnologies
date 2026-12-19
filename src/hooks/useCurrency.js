import { createContext, useContext } from 'react'
import { DEFAULT_RATES, formatPrice } from '../utils/currency'

export const CurrencyContext = createContext({
  currency: 'USD',
  detectedCurrency: 'USD',
  countryCode: 'US',
  countryName: null,
  rates: DEFAULT_RATES,
  isLiveRate: false,
  loading: false,
  setCurrency: () => {},
  formatFromUsd: (amount) => formatPrice(amount, 'USD', DEFAULT_RATES),
})

export function useCurrency() {
  return useContext(CurrencyContext)
}
