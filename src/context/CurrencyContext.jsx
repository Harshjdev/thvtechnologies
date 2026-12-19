import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CurrencyContext } from '../hooks/useCurrency'
import {
  DEFAULT_RATES,
  fetchGeoInfo,
  fetchUsdRates,
  formatPrice,
  resolveCurrencyFromCountry,
} from '../utils/currency'

export function CurrencyProvider({ children }) {
  const [rates, setRates] = useState(DEFAULT_RATES)
  const [isLiveRate, setIsLiveRate] = useState(false)
  const [countryCode, setCountryCode] = useState('US')
  const [countryName, setCountryName] = useState(null)
  const [detectedCurrency, setDetectedCurrency] = useState('USD')
  const [currency, setCurrencyState] = useState('USD')
  const manualOverrideRef = useRef(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()
    let active = true

    Promise.all([fetchGeoInfo(controller.signal), fetchUsdRates(controller.signal)]).then(
      ([geo, fx]) => {
        if (!active) return
        setRates(fx.rates)
        setIsLiveRate(fx.isLive)
        setCountryCode(geo.countryCode)
        setCountryName(geo.countryName)
        const resolved = resolveCurrencyFromCountry(geo.countryCode, geo.apiCurrency, fx.rates)
        setDetectedCurrency(resolved)
        if (!manualOverrideRef.current) {
          setCurrencyState(resolved)
        }
        setLoading(false)
      },
    )

    return () => {
      active = false
      controller.abort()
    }
  }, [])

  const setCurrency = useCallback((nextCode) => {
    manualOverrideRef.current = true
    setCurrencyState(nextCode)
  }, [])

  const formatFromUsd = useCallback(
    (usdAmount) => formatPrice(usdAmount, currency, rates),
    [currency, rates],
  )

  const value = useMemo(
    () => ({
      currency,
      detectedCurrency,
      countryCode,
      countryName,
      rates,
      isLiveRate,
      loading,
      setCurrency,
      formatFromUsd,
    }),
    [
      currency,
      detectedCurrency,
      countryCode,
      countryName,
      rates,
      isLiveRate,
      loading,
      setCurrency,
      formatFromUsd,
    ],
  )

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>
}
