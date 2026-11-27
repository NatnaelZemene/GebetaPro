/**
 * RadiusSelector.jsx — Component to pick or enter a search radius in kilometers.
 *
 * Props:
 *   value     {number}            Currently selected radius in km
 *   onChange  {(km: number)=>void}
 *   className {string}
 *   min       {number}            Minimum radius (default: 0.1)
 *   max       {number}            Maximum radius (default: 500)
 */
import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'

const RADIUS_OPTIONS = [
  { value: 5,   label: '5 km' },
  { value: 10,  label: '10 km' },
  { value: 25,  label: '25 km' },
  { value: 50,  label: '50 km' },
  { value: 100, label: '100 km' },
]

/**
 * Validates a distance/radius value in kilometers.
 *
 * @param {string|number} val
 * @param {number} [max=500]
 * @returns {{ valid: boolean, num?: number, error: string|null, code?: string }}
 */
export function validateRadius(val, max = 500) {
  const trimmed = typeof val === 'string' ? val.trim() : String(val ?? '')
  if (!trimmed) {
    return { valid: false, error: 'Please enter a distance', code: 'REQUIRED' }
  }
  const num = parseFloat(trimmed)
  if (isNaN(num)) {
    return { valid: false, error: 'Please enter a valid number', code: 'INVALID_NUMBER' }
  }
  if (num <= 0) {
    return { valid: false, error: 'Distance must be greater than 0 km', code: 'NON_POSITIVE' }
  }
  if (num > max) {
    return { valid: false, error: `Distance cannot exceed ${max} km`, code: 'MAX_EXCEEDED' }
  }
  return { valid: true, num, error: null }
}

export function RadiusSelector({
  value,
  onChange,
  className = '',
  min = 0.1,
  max = 500,
}) {
  const { t } = useTranslation()

  const isPredefined = RADIUS_OPTIONS.some((opt) => opt.value === Number(value))
  const isCustomActive = !isPredefined && value != null && value !== '' && Number(value) > 0

  const [customInput, setCustomInput] = useState(() => {
    return isCustomActive ? String(value) : ''
  })
  const [error, setError] = useState(null)

  // Sync custom input when value prop changes externally
  useEffect(() => {
    const isPredef = RADIUS_OPTIONS.some((opt) => opt.value === Number(value))
    if (isPredef) {
      setCustomInput('')
      setError(null)
    } else if (value != null && value !== '' && Number(value) !== Number(customInput)) {
      setCustomInput(String(value))
      setError(null)
    }
  }, [value, customInput])

  function handlePredefinedSelect(optValue) {
    setCustomInput('')
    setError(null)
    onChange?.(optValue)
  }

  function validate(val) {
    const res = validateRadius(val, max)
    if (!res.valid) {
      if (res.code === 'REQUIRED') {
        return { valid: false, error: t('directory.distanceRequired', res.error) }
      }
      if (res.code === 'NON_POSITIVE') {
        return { valid: false, error: t('directory.distanceMustBePositive', res.error) }
      }
      if (res.code === 'MAX_EXCEEDED') {
        return {
          valid: false,
          error: t('directory.distanceMaxExceeded', `Distance cannot exceed ${max} km`, { max }),
        }
      }
      return { valid: false, error: res.error }
    }
    return res
  }

  function handleInputChange(e) {
    const raw = e.target.value
    setCustomInput(raw)

    if (!raw.trim()) {
      setError(null)
      return
    }

    const res = validate(raw)
    if (!res.valid) {
      setError(res.error)
      return
    }

    setError(null)
    onChange?.(res.num)
  }

  function handleApply(e) {
    if (e) e.preventDefault()
    const res = validate(customInput)
    if (!res.valid) {
      setError(res.error)
      return
    }
    setError(null)
    onChange?.(res.num)
  }

  function handleInputBlur() {
    if (!customInput.trim()) {
      setError(null)
      return
    }
    const res = validate(customInput)
    if (!res.valid) {
      setError(res.error)
      return
    }
    setError(null)
    if (res.num !== Number(value)) {
      onChange?.(res.num)
    }
  }

  return (
    <div className={`flex items-center gap-2 flex-wrap ${className}`}>
      <span className="text-[12px] text-ink-3 whitespace-nowrap">
        {t('directory.radius', 'Radius:')}
      </span>

      {/* Predefined radius options */}
      <div className="flex items-center gap-1 flex-wrap">
        {RADIUS_OPTIONS.map((opt) => {
          const isSelected = !isCustomActive && value === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => handlePredefinedSelect(opt.value)}
              className={`px-2.5 py-1 rounded-full text-[12px] font-medium border transition-all ${
                isSelected
                  ? 'bg-brand text-white border-brand shadow-xs'
                  : 'bg-canvas text-ink-2 border-border hover:border-brand hover:text-brand'
              }`}
            >
              {opt.label}
            </button>
          )
        })}
      </div>

      {/* Custom distance input */}
      <form onSubmit={handleApply} className="flex items-center gap-1">
        <div className="relative flex items-center">
          <input
            id="custom-radius-input"
            name="custom_radius"
            type="number"
            min={min}
            max={max}
            step="any"
            value={customInput}
            onChange={handleInputChange}
            onBlur={handleInputBlur}
            placeholder={t('directory.customDistance', 'Custom')}
            aria-label={t('directory.customDistanceAria', 'Custom distance in kilometers')}
            aria-invalid={Boolean(error)}
            className={`w-20 h-7 pl-2.5 pr-7 text-[12px] bg-canvas border rounded-full outline-none transition-all ${
              error
                ? 'border-danger text-danger focus:ring-1 focus:ring-danger'
                : isCustomActive
                  ? 'border-brand text-brand font-medium ring-1 ring-brand/20'
                  : 'border-border text-ink focus:border-brand'
            }`}
          />
          <span className="absolute right-2 text-[11px] text-ink-3 pointer-events-none select-none">
            {t('directory.km', 'km')}
          </span>
        </div>

        <button
          type="submit"
          className={`px-2.5 py-1 h-7 rounded-full text-[12px] font-medium border transition-all ${
            isCustomActive && !error
              ? 'bg-brand text-white border-brand hover:opacity-90'
              : 'bg-canvas text-ink-2 border-border hover:border-brand hover:text-brand'
          }`}
          aria-label={t('directory.applyCustomDistance', 'Apply custom distance')}
        >
          {t('directory.apply', 'Apply')}
        </button>
      </form>

      {/* Validation error message */}
      {error && (
        <p role="alert" className="w-full text-[11px] text-danger mt-0.5 leading-tight">
          {error}
        </p>
      )}
    </div>
  )
}

export { RADIUS_OPTIONS }
