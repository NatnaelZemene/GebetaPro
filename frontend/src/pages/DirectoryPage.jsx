/**
 * DirectoryPage.jsx — GebetaPro discovery engine.
 *
 * Architecture:
 *   1. Compact discovery header  — focused, not a marketing hero
 *   2. Premium search bar        — unified query + location + submit
 *   3. Active filter chips       — clear context, easy removal
 *   4. Results toolbar           — count + view switcher + sort + map link
 *   5. Filter sidebar (desktop)  — lightweight, collapsible groups
 *   6. Result grid / list        — view-aware, layout-stable skeletons
 *   7. Pagination                — clean, keyboard-accessible
 *   8. Mobile filter sheet       — full-screen panel, sticky apply button
 *
 * All existing functionality is fully preserved:
 *   search, category_id, city, country, profile_type,
 *   verified_only, latitude, longitude, radius_km, page, page_size
 */
import { useState, useMemo, useCallback, useRef, useEffect } from 'react'
import { useSearchParams, Link, useNavigate } from 'react-router-dom'
import {
  Search, SlidersHorizontal, X, MapPin, LayoutGrid, List, Map,
  ChevronDown, ChevronUp, ChevronLeft, ChevronRight, Users, BadgeCheck, LocateFixed, ArrowRight,
  ArrowUpRight, History, Clock, Star,
} from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { toEnglishSearchTerm, toEnglishCity } from '../lib/searchTermMap.js'
import {
  getSearchHistory, saveSearchHistory, removeSearchHistoryItem, clearSearchHistory,
  getViewedProfiles, removeViewedProfile, clearViewedProfiles,
} from '../utils/historyStorage.js'
import { Navbar }    from '../components/layout/Navbar.jsx'
import { Footer }    from '../components/layout/Footer.jsx'
import { Button }    from '../components/ui/Button.jsx'
import { SkeletonCard, SkeletonListCard } from '../components/ui/Skeleton.jsx'
import { ProfileCard, ProfileListCard }   from '../features/profiles/components/ProfileCard.jsx'
import { useProfileSearch }  from '../features/profiles/hooks/useProfile.js'
import { useCategories }     from '../features/profiles/hooks/useCategories.js'
import { CategoryIconInline } from '../features/profiles/components/CategoryIcon.jsx'
import { RadiusSelector }    from '../features/locations/components/RadiusSelector.jsx'
import { UserLocationButtonControlled } from '../features/locations/components/UserLocationButton.jsx'
import { useGeolocation }    from '../features/locations/hooks/useGeolocation.js'
import { SortDropdown, SORT_OPTIONS_CONFIG } from '../features/profiles/components/SortDropdown.jsx'
import { UltimateSearchBar } from '../features/profiles/components/UltimateSearchBar.jsx'

/* ── Constants ───────────────────────────────────────────────────────────────── */

const PROFILE_TYPE_VALUES = [
  'PROFESSIONAL','FREELANCER','BUSINESS','SHOP','COMPANY','ORGANIZATION','PERSONAL',
]

const SORT_OPTION_VALUES = [
  { value: 'featured', labelKey: 'directory.recommended'   },
  { value: 'rating',   labelKey: 'directory.highestRated'  },
  { value: 'newest',   labelKey: 'directory.newest'        },
]

function flattenCategories(tree) {
  const result = []
  for (const cat of tree) {
    if (cat.isChild !== undefined) {
      result.push(cat)
    } else {
      result.push({ ...cat, isChild: !!cat.parent_id })
      if (Array.isArray(cat.children)) {
        for (const child of cat.children) result.push({ ...child, isChild: true })
      }
    }
  }
  return result
}

/* ── Sub-components ──────────────────────────────────────────────────────────── */

/**
 * CollapsibleGroup — filter section with animated open/close.
 */
function CollapsibleGroup({ title, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-border last:border-b-0">
      <button
        type="button"
        onClick={() => setOpen(o => !o)}
        className="
          w-full flex items-center justify-between
          py-3 text-left
          text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-3
          hover:text-ink transition-colors duration-150
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1
        "
        aria-expanded={open}
      >
        {title}
        {open
          ? <ChevronUp  size={13} className="text-ink-4 shrink-0" />
          : <ChevronDown size={13} className="text-ink-4 shrink-0" />
        }
      </button>
      {open && <div className="pb-4">{children}</div>}
    </div>
  )
}

/**
 * Toggle — minimal on/off pill switch.
 */
function Toggle({ checked, onChange, id }) {
  return (
    <button
      type="button"
      role="switch"
      id={id}
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`
        relative inline-flex w-8 h-[18px] rounded-full border
        transition-colors duration-150 shrink-0
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1
        ${checked ? 'bg-brand border-brand' : 'bg-surface-2 border-border-2'}
      `}
    >
      <span
        className={`
          absolute top-[2px] w-[13px] h-[13px] bg-white rounded-full shadow
          transition-transform duration-150
          ${checked ? 'translate-x-[14px]' : 'translate-x-[2px]'}
        `}
      />
    </button>
  )
}

/* ── FilterPanel ─────────────────────────────────────────────────────────────── */
function FilterPanel({
  filters, updateFilter,
  categories, geo, radiusKm, setRadiusKm,
  useNearMe, setUseNearMe,
  effectiveLat, isNearMeActive,
  clearFilters, activeFilterCount,
}) {
  const { t } = useTranslation()

  // Keep display values for city/country separate so we can show what the
  // user typed while only committing the normalised English term on blur/Enter.
  const [cityDisplay,    setCityDisplay]    = useState(filters.city)
  const [countryDisplay, setCountryDisplay] = useState(filters.country)

  // When filters are cleared externally, sync display states back
  useEffect(() => { setCityDisplay(filters.city) },    [filters.city])
  useEffect(() => { setCountryDisplay(filters.country) }, [filters.country])

  function commitCity(val) {
    // updateFilter already calls toEnglishCity() internally
    updateFilter('city', val.trim())
    // Show the stored (possibly resolved) value
    setCityDisplay(filters.city)
  }

  function commitCountry(val) {
    updateFilter('country', val.trim())
    setCountryDisplay(filters.country)
  }

  return (
    <div className="flex flex-col">

      {/* ── Near me ──────────────────────────────────────────────────── */}
      <CollapsibleGroup title={t('directory.filterGroups.nearMe')} defaultOpen>
        <div className="flex flex-col gap-2">
          <UserLocationButtonControlled
            loading={geo.loading}
            error={null}
            supported={geo.supported}
            onRequest={() => {
              geo.getLocation()
              setUseNearMe(true)
              updateFilter('page', 1)
            }}
            label={isNearMeActive ? t('directory.locationSet') : t('directory.useMyLocation')}
          />
          {geo.error && (
            <p className="text-[11.5px] text-danger leading-snug">{geo.error}</p>
          )}
          {isNearMeActive && (
            <>
              <RadiusSelector
                value={radiusKm}
                onChange={km => { setRadiusKm(km); updateFilter('page', 1) }}
              />
              <button
                type="button"
                onClick={() => { setUseNearMe(false); geo.clear?.(); updateFilter('page', 1) }}
                className="text-[12px] text-danger hover:opacity-80 hover:no-underline transition-opacity text-left"
              >
                {t('directory.clearLocation')}
              </button>
            </>
          )}
        </div>
      </CollapsibleGroup>

      {/* ── Category ─────────────────────────────────────────────────── */}
      <CollapsibleGroup title={t('directory.filterGroups.category')} defaultOpen>
        <div className="flex flex-col gap-px max-h-56 overflow-y-auto pr-1" style={{ scrollbarWidth: 'thin' }}>
          <button
            type="button"
            onClick={() => updateFilter('category_id', '')}
            className={`
              text-left text-[13px] px-2 py-1.5 rounded-lg transition-colors duration-100
              ${!filters.category_id
                ? 'bg-brand-light text-brand font-semibold'
                : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
              }
            `}
          >
            {t('directory.allCategories')}
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => updateFilter('category_id', filters.category_id === cat.id ? '' : cat.id)}
              className={`
                text-left text-[13px] px-2 py-1.5 rounded-lg transition-colors duration-100
                flex items-center gap-1.5
                ${cat.isChild ? 'pl-5 text-[12px]' : ''}
                ${filters.category_id === cat.id
                  ? 'bg-brand-light text-brand font-semibold'
                  : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                }
              `}
            >
              <CategoryIconInline slug={cat.slug} name={cat.name} size={12} className="shrink-0" />
              {cat.name}
            </button>
          ))}
        </div>
      </CollapsibleGroup>

      {/* ── Location ─────────────────────────────────────────────────── */}
      <CollapsibleGroup title={t('directory.filterGroups.location')} defaultOpen>
        <div className="flex flex-col gap-2">
          <div className="relative">
            <MapPin size={12} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-ink-3 pointer-events-none" />
            <input
              type="text"
              placeholder={t('directory.locationPlaceholder')}
              value={cityDisplay}
              onChange={e => setCityDisplay(e.target.value)}
              onBlur={e => commitCity(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && commitCity(e.target.value)}
              className="
                w-full h-8 pl-7 pr-2.5
                bg-canvas border border-border rounded-lg
                text-[13px] text-ink placeholder:text-ink-3
                outline-none focus:border-brand transition-colors duration-150
              "
              aria-label={t('directory.locationPlaceholder')}
            />
          </div>
          <input
            type="text"
            placeholder={t('directory.countryPlaceholder')}
            value={countryDisplay}
            onChange={e => setCountryDisplay(e.target.value)}
            onBlur={e => commitCountry(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && commitCountry(e.target.value)}
            className="
              w-full h-8 px-2.5
              bg-canvas border border-border rounded-lg
              text-[13px] text-ink placeholder:text-ink-3
              outline-none focus:border-brand transition-colors duration-150
            "
            aria-label={t('directory.countryPlaceholder')}
          />
        </div>
      </CollapsibleGroup>

      {/* ── Profile type ─────────────────────────────────────────────── */}
      <CollapsibleGroup title={t('directory.filterGroups.type')} defaultOpen>
        <div className="flex flex-col gap-px">
          <button
            type="button"
            onClick={() => updateFilter('profile_type', '')}
            className={`
              text-left text-[13px] px-2 py-1.5 rounded-lg transition-colors duration-100
              ${!filters.profile_type
                ? 'bg-brand-light text-brand font-semibold'
                : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
              }
            `}
          >
            {t('directory.allTypes')}
          </button>
          {PROFILE_TYPE_VALUES.map(value => (
            <button
              key={value}
              type="button"
              onClick={() => updateFilter('profile_type', value)}
              className={`
                text-left text-[13px] px-2 py-1.5 rounded-lg transition-colors duration-100
                ${filters.profile_type === value
                  ? 'bg-brand-light text-brand font-semibold'
                  : 'text-ink-2 hover:bg-surface-2 hover:text-ink'
                }
              `}
            >
              {t(`directory.profileTypes.${value}`)}
            </button>
          ))}
        </div>
      </CollapsibleGroup>

      {/* ── Trust ────────────────────────────────────────────────────── */}
      <CollapsibleGroup title={t('directory.filterGroups.trust')} defaultOpen={false}>
        <label
          htmlFor="verified-toggle"
          className="flex items-center justify-between cursor-pointer select-none group py-0.5"
        >
          <span className="flex items-center gap-1.5 text-[13px] text-ink">
            <BadgeCheck size={13} className="text-brand" aria-hidden="true" />
            {t('directory.verifiedOnly')}
          </span>
          <Toggle
            id="verified-toggle"
            checked={filters.verified_only}
            onChange={v => updateFilter('verified_only', v)}
          />
        </label>

        {/* Open now toggle */}
        <label
          htmlFor="open-now-toggle"
          className="flex items-center justify-between cursor-pointer select-none group py-0.5 mt-2 pt-2 border-t border-border/60"
        >
          <span className="flex items-center gap-1.5 text-[13px] text-ink">
            <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" style={{ animationDuration: '2s' }} />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            {t('directory.openNowOnly', 'Open now')}
          </span>
          <Toggle
            id="open-now-toggle"
            checked={filters.open_now}
            onChange={v => updateFilter('open_now', v)}
          />
        </label>
      </CollapsibleGroup>

      {/* ── Clear all ────────────────────────────────────────────────── */}
      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="
            mt-3 flex items-center gap-1.5 text-[12.5px] text-danger
            hover:opacity-80 hover:no-underline transition-opacity duration-150
          "
        >
          <X size={12} />
          {t('directory.clearAllFilters')}
        </button>
      )}
    </div>
  )
}

/* ── ActiveFilterChips ───────────────────────────────────────────────────────── */
function ActiveFilterChips({ filters, categories, useNearMe, updateFilter, setUseNearMe, geo, isNearMeActive, radiusKm, clearFilters, onClearSearch }) {
  const { t } = useTranslation()
  const chips = []

  if (filters.search) {
    chips.push({
      key: 'search',
      label: `"${filters.search}"`,
      onRemove: () => { updateFilter('search', ''); onClearSearch?.() },
    })
  }
  if (filters.category_id) {
    const cat = categories.find(c => c.id === filters.category_id)
    chips.push({
      key: 'category',
      label: cat?.name || t('directory.filterGroups.category'),
      onRemove: () => updateFilter('category_id', ''),
    })
  }
  if (filters.city) {
    chips.push({
      key: 'city',
      label: filters.city,
      icon: <MapPin size={10} />,
      onRemove: () => updateFilter('city', ''),
    })
  }
  if (filters.country) {
    chips.push({
      key: 'country',
      label: filters.country,
      icon: <MapPin size={10} />,
      onRemove: () => updateFilter('country', ''),
    })
  }
  if (filters.profile_type) {
    chips.push({
      key: 'type',
      label: t(`directory.profileTypes.${filters.profile_type}`),
      onRemove: () => updateFilter('profile_type', ''),
    })
  }
  if (filters.verified_only) {
    chips.push({
      key: 'verified',
      label: t('directory.verified'),
      icon: <BadgeCheck size={10} />,
      onRemove: () => updateFilter('verified_only', false),
    })
  }
  if (filters.open_now) {
    chips.push({
      key: 'open_now',
      label: t('profile.hours.openNow', 'Open now'),
      onRemove: () => updateFilter('open_now', false),
    })
  }
  if (isNearMeActive) {
    chips.push({
      key: 'nearme',
      label: radiusKm ? `${t('directory.nearMe')} (${radiusKm} km)` : t('directory.nearMe'),
      icon: <LocateFixed size={10} />,
      onRemove: () => { setUseNearMe(false); geo.clear?.(); updateFilter('page', 1) },
    })
  }

  if (chips.length === 0) return null

  return (
    <div className="flex items-center gap-2 flex-wrap" role="group" aria-label={t('directory.activeFilters')}>
      {chips.map(chip => (
        <span
          key={chip.key}
          className="
            inline-flex items-center gap-1.5
            text-[12px] font-medium text-ink
            bg-surface border border-border
            pl-2.5 pr-1.5 py-1 rounded-full
            transition-colors duration-150
          "
        >
          {chip.icon && <span className="text-ink-3" aria-hidden="true">{chip.icon}</span>}
          {chip.label}
          <button
            type="button"
            onClick={chip.onRemove}
            className="
              flex items-center justify-center
              w-4 h-4 rounded-full
              text-ink-3 hover:text-ink hover:bg-surface-2
              transition-colors duration-100
              focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand
            "
            aria-label={`${t('directory.remove')} ${chip.label}`}
          >
            <X size={9} />
          </button>
        </span>
      ))}
      {chips.length > 1 && (
        <button
          type="button"
          onClick={clearFilters}
          className="text-[12px] text-ink-3 hover:text-danger transition-colors duration-150 underline underline-offset-2"
        >
          {t('directory.clearAll')}
        </button>
      )}
    </div>
  )
}

/* ── EmptyState ──────────────────────────────────────────────────────────────── */
function EmptyState({ filters, categories, clearFilters, updateFilter }) {
  const { t } = useTranslation()
  const hasSearch   = !!filters.search
  const hasLocation = !!(filters.city || filters.country)
  const hasCat      = !!filters.category_id
  const catName     = hasCat ? categories.find(c => c.id === filters.category_id)?.name : null

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
      <div className="w-14 h-14 rounded-2xl bg-surface-2 border border-border flex items-center justify-center mb-5">
        <Users size={24} className="text-ink-4" aria-hidden="true" />
      </div>

      <h3 className="text-[17px] font-semibold text-ink mb-2">
        {hasSearch
          ? t('directory.empty.noResults', { search: filters.search })
          : t('directory.empty.noProfiles')
        }
      </h3>

      <p className="text-[13.5px] text-ink-2 max-w-sm leading-relaxed mb-6">
        {hasLocation && hasSearch
          ? t('directory.empty.noResultsLocation', { search: filters.search, location: filters.city || filters.country })
          : hasCat && hasSearch
          ? t('directory.empty.noResultsCategory', { category: catName, search: filters.search })
          : hasSearch
          ? t('directory.empty.tryDifferent')
          : t('directory.empty.removeFilters')
        }
      </p>

      <div className="flex flex-wrap gap-2 justify-center">
        {hasSearch && (
          <button
            type="button"
            onClick={() => updateFilter('search', '')}
            className="
              inline-flex items-center gap-1.5 text-[13px] font-medium
              text-ink border border-border bg-surface
              px-3.5 py-2 rounded-lg
              hover:border-brand-border hover:bg-brand-light/30
              transition-all duration-150
            "
          >
            <X size={12} /> {t('directory.empty.clearSearch')}
          </button>
        )}
        {hasLocation && (
          <button
            type="button"
            onClick={() => { updateFilter('city', ''); updateFilter('country', '') }}
            className="
              inline-flex items-center gap-1.5 text-[13px] font-medium
              text-ink border border-border bg-surface
              px-3.5 py-2 rounded-lg
              hover:border-brand-border hover:bg-brand-light/30
              transition-all duration-150
            "
          >
            <MapPin size={12} /> {t('directory.empty.removeLocation')}
          </button>
        )}
        {(hasSearch || hasLocation || hasCat) && (
          <Button variant="secondary" size="md" onClick={clearFilters}>
            {t('directory.clearAllFilters')}
          </Button>
        )}
      </div>
    </div>
  )
}

/* ── Pagination ──────────────────────────────────────────────────────────────── */
function Pagination({ page, totalPages, onPageChange }) {
  const { t } = useTranslation()
  if (totalPages <= 1) return null

  const pages = []
  const addPage = (n) => { if (!pages.includes(n) && n >= 1 && n <= totalPages) pages.push(n) }
  addPage(1); addPage(page - 1); addPage(page); addPage(page + 1); addPage(totalPages)
  pages.sort((a, b) => a - b)

  const items = []
  for (let i = 0; i < pages.length; i++) {
    if (i > 0 && pages[i] - pages[i - 1] > 1) items.push(null)
    items.push(pages[i])
  }

  return (
    <nav className="flex items-center justify-center gap-1 mt-10" aria-label="Pagination">
      <button
        type="button"
        onClick={() => onPageChange(page - 1)}
        disabled={page <= 1}
        className="h-9 px-3.5 rounded-lg border border-border text-[13px] font-medium text-ink-2 hover:border-brand-border hover:text-ink hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:bg-transparent transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1"
        aria-label={t('directory.pagination.previous')}
      >←</button>

      {items.map((p, i) =>
        p === null ? (
          <span key={`gap-${i}`} className="px-2 text-ink-4 text-[13px]">…</span>
        ) : (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            aria-current={p === page ? 'page' : undefined}
            className={`h-9 min-w-[36px] px-2.5 rounded-lg text-[13px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1 ${
              p === page
                ? 'bg-brand text-white border border-brand'
                : 'border border-border text-ink-2 hover:border-brand-border hover:text-ink hover:bg-surface-2'
            }`}
          >{p}</button>
        )
      )}

      <button
        type="button"
        onClick={() => onPageChange(page + 1)}
        disabled={page >= totalPages}
        className="h-9 px-3.5 rounded-lg border border-border text-[13px] font-medium text-ink-2 hover:border-brand-border hover:text-ink hover:bg-surface-2 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:bg-transparent transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-1"
        aria-label={t('directory.pagination.next')}
      >→</button>
    </nav>
  )
}

/**
 * CategoryQuickNav — Horizontal scrollable category pill bar with smooth desktop controls.
 * Fixes left-overflow clipping on 14-inch laptops by enforcing start-alignment and providing scroll chevrons.
 */
function CategoryQuickNav({ categories, selectedCategoryId, onSelectCategory }) {
  const { t } = useTranslation()
  const scrollRef = useRef(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)

  const rootCategories = useMemo(
    () => categories.filter(c => !c.isChild),
    [categories],
  )

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 6)
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 6)
  }, [])

  useEffect(() => {
    updateScrollState()
    const el = scrollRef.current
    if (!el) return

    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)

    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState, rootCategories])

  const handleScroll = (direction) => {
    const el = scrollRef.current
    if (!el) return
    const offset = direction === 'left' ? -320 : 320
    el.scrollBy({ left: offset, behavior: 'smooth' })
  }

  if (rootCategories.length === 0) return null

  return (
    <div className="relative mt-2 pb-3">
      {/* Left scroll chevron & gentle fade */}
      {canScrollLeft && (
        <>
          <div
            className="absolute left-0 top-0 bottom-3 w-12 bg-gradient-to-r from-surface to-transparent pointer-events-none z-[5]"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => handleScroll('left')}
            className="
              absolute left-0 top-1/2 -translate-y-1/2 z-10
              w-7 h-7 sm:w-8 sm:h-8 rounded-full
              bg-surface/95 border border-border shadow-md
              flex items-center justify-center text-ink hover:text-brand hover:scale-105 active:scale-95
              transition-all duration-150 cursor-pointer backdrop-blur-sm
            "
            aria-label="Scroll categories left"
          >
            <ChevronLeft size={16} />
          </button>
        </>
      )}

      {/* Scrollable pill track: starts cleanly at left margin, never clips */}
      <div
        ref={scrollRef}
        className="
          flex items-center gap-1.5 overflow-x-auto py-1 px-1
          justify-start scroll-smooth
          [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden
        "
        role="navigation"
        aria-label="Filter by category"
      >
        <button
          type="button"
          onClick={() => onSelectCategory('')}
          className={`
            flex items-center gap-1.5 px-3 py-1.5
            text-[12.5px] font-medium whitespace-nowrap rounded-lg
            transition-all duration-150 shrink-0 cursor-pointer
            ${!selectedCategoryId
              ? 'bg-ink text-surface font-semibold shadow-xs'
              : 'text-ink-2 hover:text-ink hover:bg-surface-2/80'
            }
          `}
        >
          {t('directory.allCategories')}
        </button>

        {rootCategories.map(cat => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.id)}
            className={`
              flex items-center gap-1.5 px-3 py-1.5
              text-[12.5px] font-medium whitespace-nowrap rounded-lg
              transition-all duration-150 shrink-0 cursor-pointer
              ${selectedCategoryId === cat.id
                ? 'bg-ink text-surface font-semibold shadow-xs'
                : 'text-ink-2 hover:text-ink hover:bg-surface-2/80'
              }
            `}
            aria-pressed={selectedCategoryId === cat.id}
          >
            <CategoryIconInline slug={cat.slug} name={cat.name} size={13} />
            {cat.name}
          </button>
        ))}
      </div>

      {/* Right scroll chevron & gentle fade */}
      {canScrollRight && (
        <>
          <div
            className="absolute right-0 top-0 bottom-3 w-12 bg-gradient-to-l from-surface to-transparent pointer-events-none z-[5]"
            aria-hidden="true"
          />
          <button
            type="button"
            onClick={() => handleScroll('right')}
            className="
              absolute right-0 top-1/2 -translate-y-1/2 z-10
              w-7 h-7 sm:w-8 sm:h-8 rounded-full
              bg-surface/95 border border-border shadow-md
              flex items-center justify-center text-ink hover:text-brand hover:scale-105 active:scale-95
              transition-all duration-150 cursor-pointer backdrop-blur-sm
            "
            aria-label="Scroll categories right"
          >
            <ChevronRight size={16} />
          </button>
        </>
      )}
    </div>
  )
}

/* ════════════════════════════════════════════════════════════════════════════════
   DirectoryPage
════════════════════════════════════════════════════════════════════════════════ */
export default function DirectoryPage() {
  const { t } = useTranslation()
  const [searchParams, setSearchParams] = useSearchParams()
  const navigate = useNavigate()

  const SORT_OPTIONS = SORT_OPTION_VALUES.map(o => ({ value: o.value, label: t(o.labelKey) }))

  /* ── View state ─────────────────────────────────────────────────────────── */
  const [sheetOpen, setSheetOpen] = useState(false)       // mobile filter sheet
  const [viewMode, setViewMode]   = useState('grid')       // 'grid' | 'list'
  const searchInputRef = useRef(null)

  /* ── Geolocation ────────────────────────────────────────────────────────── */
  const geo = useGeolocation()
  const urlLat = searchParams.get('lat') || searchParams.get('latitude')
  const urlLng = searchParams.get('lng') || searchParams.get('longitude')
  const urlRadius = searchParams.get('radius') || searchParams.get('radius_km')
  const [radiusKm, setRadiusKm]   = useState(() => {
    if (!urlRadius) return 10
    const parsed = parseFloat(urlRadius)
    return !isNaN(parsed) && parsed > 0 && parsed <= 500 ? parsed : 10
  })
  const [useNearMe, setUseNearMe] = useState(() => Boolean(urlLat && urlLng))

  const effectiveLat = geo.lat != null ? geo.lat : (urlLat ? parseFloat(urlLat) : null)
  const effectiveLng = geo.lng != null ? geo.lng : (urlLng ? parseFloat(urlLng) : null)
  const isNearMeActive = useNearMe && effectiveLat != null && effectiveLng != null

  /* ── Filter state (derived directly from URL params as single source of truth) ── */
  // Deriving filter state from searchParams eliminates circular sync effects,
  // preventing rapid re-render oscillation ("vibration blinking") when users filter or navigate.
  const filters = useMemo(() => ({
    search:        toEnglishSearchTerm(searchParams.get('search')  || ''),
    category_id:   searchParams.get('category_id')   || '',
    city:          toEnglishCity(searchParams.get('city')          || ''),
    country:       searchParams.get('country')        || '',
    profile_type:  searchParams.get('profile_type')  || '',
    verified_only: searchParams.get('verified_only') === 'true',
    open_now:      searchParams.get('open_now')      === 'true',
    sort:          searchParams.get('sort')           || 'featured',
    page:          parseInt(searchParams.get('page')  || '1', 10) || 1,
  }), [searchParams])

  /* ── Local search input (tracks typed value before submit) ─────────────── */
  // We keep the raw typed/translated text in the input box so the UI feels
  // natural, but normalise to English only on submit.
  const [searchInput, setSearchInput] = useState(filters.search)
  // Same pattern for the inline city field in the top bar
  const [cityInput, setCityInput] = useState(filters.city)

  useEffect(() => {
    setSearchInput(filters.search)
  }, [filters.search])

  useEffect(() => {
    setCityInput(filters.city)
  }, [filters.city])

  /* ── Device History (Persistent across sessions if logged in / on device) ── */
  const [recentSearches, setRecentSearches] = useState(() => getSearchHistory())
  const [viewedProfiles, setViewedProfiles] = useState(() => getViewedProfiles())

  useEffect(() => {
    function refreshHistory() {
      setRecentSearches(getSearchHistory())
      setViewedProfiles(getViewedProfiles())
    }
    window.addEventListener('gebetapro:history_updated', refreshHistory)
    return () => window.removeEventListener('gebetapro:history_updated', refreshHistory)
  }, [])

  function handleSelectRecentSearch(item) {
    const s = item.search || ''
    const c = item.city || ''
    setSearchInput(s)
    setCityInput(c)
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      const resolvedSearch = toEnglishSearchTerm(s)
      const resolvedCity = toEnglishCity(c)
      if (resolvedSearch) next.set('search', resolvedSearch); else next.delete('search')
      if (resolvedCity) next.set('city', resolvedCity); else next.delete('city')
      next.delete('page')
      return next
    }, { replace: true })
  }

  function handleRemoveRecentSearch(e, id) {
    e.stopPropagation()
    removeSearchHistoryItem(id)
    setRecentSearches(getSearchHistory())
  }

  function handleClearAllSearches() {
    clearSearchHistory()
    setRecentSearches([])
  }

  function handleRemoveViewedProfile(e, slug) {
    e.stopPropagation()
    e.preventDefault()
    removeViewedProfile(slug)
    setViewedProfiles(getViewedProfiles())
  }

  function handleClearAllViewedProfiles() {
    clearViewedProfiles()
    setViewedProfiles([])
  }

  /* ── Categories ─────────────────────────────────────────────────────────── */
  const { data: categoriesData } = useCategories()
  const categories = useMemo(
    () => flattenCategories(Array.isArray(categoriesData) ? categoriesData : []),
    [categoriesData],
  )

  /* ── API params ─────────────────────────────────────────────────────────── */
  const apiParams = useMemo(() => {
    const p = { page: filters.page, page_size: 24 }
    if (filters.search)        p.search        = filters.search
    if (filters.category_id)   p.category_id   = filters.category_id
    if (filters.city)          p.city          = filters.city
    if (filters.country)       p.country       = filters.country
    if (filters.profile_type)  p.profile_type  = filters.profile_type
    if (filters.verified_only) p.verified_only = true
    if (filters.open_now)      p.open_now      = true
    if (filters.sort)          p.sort          = filters.sort
    if (isNearMeActive) {
      p.latitude  = effectiveLat
      p.longitude = effectiveLng
      p.radius_km = radiusKm
    }
    return p
  }, [filters, isNearMeActive, effectiveLat, effectiveLng, radiusKm])

  /* ── Data ───────────────────────────────────────────────────────────────── */
  const { data, isLoading, isFetching } = useProfileSearch(apiParams)
  const profiles    = data?.profiles    || []
  const pagination  = data?.pagination  || {}
  const total       = pagination.total  ?? profiles.length
  const totalPages  = pagination.total_pages ?? 1

  /* ── Handlers ───────────────────────────────────────────────────────────── */
  const updateFilter = useCallback((key, value) => {
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      let resolved = value
      if (key === 'search' && typeof value === 'string') {
        resolved = toEnglishSearchTerm(value)
      } else if (key === 'city' && typeof value === 'string') {
        resolved = toEnglishCity(value)
      }

      if (!resolved || resolved === 'featured' || (key === 'page' && Number(resolved) <= 1)) {
        next.delete(key)
      } else {
        next.set(key, String(resolved))
      }

      // Any filter change other than page resets page back to 1
      if (key !== 'page') {
        next.delete('page')
      }

      return next
    }, { replace: true })
  }, [setSearchParams])

  function submitSearch(e) {
    e?.preventDefault()
    const cleanSearch = searchInput.trim()
    const cleanCity = cityInput.trim()
    if (cleanSearch || cleanCity) {
      saveSearchHistory({ search: cleanSearch, city: cleanCity })
      setRecentSearches(getSearchHistory())
    }
    setSearchParams(prev => {
      const next = new URLSearchParams(prev)
      const resolvedSearch = toEnglishSearchTerm(cleanSearch)
      const resolvedCity = toEnglishCity(cleanCity)
      if (resolvedSearch) next.set('search', resolvedSearch); else next.delete('search')
      if (resolvedCity) next.set('city', resolvedCity); else next.delete('city')
      next.delete('page')
      return next
    }, { replace: true })
  }

  function clearFilters() {
    setSearchInput('')
    setCityInput('')
    setSearchParams(new URLSearchParams(), { replace: true })
    setUseNearMe(false)
    geo.clear?.()
  }

  /* Keyboard shortcut: "/" focuses the search input */
  useEffect(() => {
    function handler(e) {
      if (e.key === '/' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault()
        searchInputRef.current?.focus()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  /* Close sheet on route change */
  useEffect(() => { setSheetOpen(false) }, [searchParams])

  /* ── Derived ─────────────────────────────────────────────────────────────── */
  const activeFilterCount = [
    filters.category_id, filters.city, filters.country,
    filters.profile_type, filters.verified_only ? 'v' : '',
    filters.open_now ? 'o' : '',
    isNearMeActive ? 'n' : '',
  ].filter(Boolean).length

  const allActiveCount = activeFilterCount + (filters.search ? 1 : 0)

  const filterPanelProps = {
    filters, updateFilter, categories,
    geo, radiusKm, setRadiusKm,
    useNearMe, setUseNearMe,
    effectiveLat, isNearMeActive,
    clearFilters, activeFilterCount,
  }

  // Shared callback passed to ActiveFilterChips so it can clear the local
  // search input box when the search chip is removed
  function handleClearSearch() {
    setSearchInput('')
    setCityInput('')
  }

  /* ── Render ──────────────────────────────────────────────────────────────── */
  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <Navbar />

      <main className="flex-1" id="main-content">

        {/* ══════════════════════════════════════════════════════════════════
            § 1  DISCOVERY HEADER
            Compact. Focused. The search is the centrepiece.
        ════════════════════════════════════════════════════════════════════ */}
        <div className="bg-surface border-b border-border">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-6 pb-0">

            {/* Context header */}
            <div className="text-center max-w-2xl mx-auto mb-5">
              <h1 className="text-[22px] sm:text-[28px] font-extrabold text-ink tracking-tight">
                {t('directory.findAnyone')}
              </h1>
            </div>

            {/* ── Ultimate Command Bar Search Engine ─────────────────── */}
            <UltimateSearchBar
              initialSearch={searchInput}
              initialCity={cityInput}
              onSearch={({ search, city, category_id }) => {
                const s = search !== undefined ? search : searchInput
                const c = city !== undefined ? city : cityInput
                if (search !== undefined) setSearchInput(search)
                if (city !== undefined) setCityInput(city)

                if (s || c) {
                  saveSearchHistory({ search: s || '', city: c || '' })
                  setRecentSearches(getSearchHistory())
                }

                setSearchParams(prev => {
                  const next = new URLSearchParams(prev)
                  if (search !== undefined) {
                    const resolved = toEnglishSearchTerm(search)
                    if (resolved) next.set('search', resolved); else next.delete('search')
                  }
                  if (city !== undefined) {
                    const resolved = toEnglishCity(city)
                    if (resolved) next.set('city', resolved); else next.delete('city')
                  }
                  if (category_id !== undefined) {
                    if (category_id) next.set('category_id', category_id); else next.delete('category_id')
                  }
                  next.delete('page')
                  return next
                }, { replace: true })
              }}
              recentSearches={recentSearches}
              onSelectRecent={(item) => handleSelectRecentSearch(item)}
              onClearRecent={handleClearAllSearches}
              onUseCurrentLocation={() => {
                if (!geo.supported) return
                if (effectiveLat == null) {
                  geo.getLocation()
                }
                setUseNearMe(true)
                updateFilter('page', 1)
              }}
              isLocating={geo.loading}
            />

            {/* ── Category quick-nav ──────────────────────────────────── */}
            <CategoryQuickNav
              categories={categories}
              selectedCategoryId={filters.category_id}
              onSelectCategory={(id) => updateFilter('category_id', filters.category_id === id ? '' : id)}
            />
          </div>
        </div>

        {/* ══════════════════════════════════════════════════════════════════
            § 2  RESULTS AREA
        ════════════════════════════════════════════════════════════════════ */}
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6">
          <div className="flex gap-7">

            {/* ── Desktop filter sidebar ──────────────────────────────── */}
            <aside
              className="hidden lg:block w-52 shrink-0"
              aria-label="Filters"
            >
              <div className="sticky top-[76px]">
                {/* Sidebar header */}
                <div className="flex items-center justify-between mb-1 pb-3 border-b border-border">
                  <span className="text-[13px] font-semibold text-ink">{t('directory.filters')}</span>
                  {activeFilterCount > 0 && (
                    <button
                      type="button"
                      onClick={clearFilters}
                      className="text-[12px] text-danger hover:opacity-80 hover:no-underline transition-opacity"
                    >
                      {t('directory.clearAll')}
                    </button>
                  )}
                </div>
                <FilterPanel {...filterPanelProps} />
              </div>
            </aside>

            {/* ── Results column ─────────────────────────────────────── */}
            <div className="flex-1 min-w-0">

              {/* ── Recently Viewed Profiles on Device ────────────────── */}
              {viewedProfiles.length > 0 && !filters.search && !filters.category_id && filters.page === 1 && (
                <section
                  className="mb-6 p-4 sm:p-5 rounded-2xl bg-surface border border-border shadow-xs"
                  aria-label={t('directory.resumeWhereYouLeftOff')}
                >
                  <div className="flex items-center justify-between gap-3 mb-3.5">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-brand-light text-brand shrink-0">
                        <History size={15} />
                      </span>
                      <div>
                        <h2 className="text-[14px] font-bold text-ink leading-tight">
                          {t('directory.resumeWhereYouLeftOff')}
                        </h2>
                        <p className="text-[11.5px] text-ink-3 hidden sm:block mt-0.5">
                          {t('directory.recentlyViewedSub')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleClearAllViewedProfiles}
                      className="text-[12px] text-ink-3 hover:text-danger hover:underline transition-colors shrink-0 cursor-pointer"
                    >
                      {t('directory.clearRecentProfiles')}
                    </button>
                  </div>

                  {/* Horizontal scroll strip */}
                  <div
                    className="flex items-stretch gap-3 overflow-x-auto pb-1.5 -mx-1 px-1"
                    style={{ scrollbarWidth: 'none' }}
                  >
                    {viewedProfiles.map((p) => (
                      <div
                        key={p.slug}
                        className="
                          group relative flex-shrink-0 w-44 sm:w-48
                          p-3 rounded-xl bg-canvas border border-border
                          hover:border-brand-border hover:shadow-md
                          transition-all duration-150 flex flex-col justify-between
                        "
                      >
                        {/* Remove button */}
                        <button
                          type="button"
                          onClick={(e) => handleRemoveViewedProfile(e, p.slug)}
                          className="
                            absolute top-2 right-2 z-10 w-5 h-5 rounded-full
                            bg-surface/90 border border-border text-ink-3
                            hover:text-danger hover:border-danger hover:bg-surface
                            flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 sm:group-hover:opacity-100
                            transition-opacity duration-150 cursor-pointer
                          "
                          title="Remove from history"
                          aria-label="Remove from history"
                        >
                          ×
                        </button>

                        <Link
                          to={`/@${p.slug}`}
                          className="flex items-center gap-2.5 mb-2 hover:no-underline"
                        >
                          {p.avatar_url ? (
                            <img
                              src={p.avatar_url}
                              alt={p.full_name}
                              className="w-10 h-10 rounded-full object-cover border border-border shrink-0"
                            />
                          ) : (
                            <div className="w-10 h-10 rounded-full bg-brand-light text-brand flex items-center justify-center text-sm font-bold shrink-0">
                              {p.full_name?.charAt(0) || 'P'}
                            </div>
                          )}
                          <div className="min-w-0 flex-1 pr-3">
                            <p className="text-[13px] font-semibold text-ink truncate group-hover:text-brand transition-colors">
                              {p.full_name}
                            </p>
                            <p className="text-[11.5px] text-ink-3 truncate">
                              {p.title || p.category_name || t('directory.profileTypes.PROFESSIONAL')}
                            </p>
                          </div>
                        </Link>

                        <div className="flex items-center justify-between text-[11px] text-ink-3 border-t border-border/60 pt-2 mt-auto">
                          <span className="truncate max-w-[95px]">{p.city || 'Ethiopia'}</span>
                          {p.avg_rating > 0 && (
                            <span className="flex items-center gap-0.5 text-amber-500 font-semibold shrink-0">
                              <Star size={10} className="fill-amber-400 text-amber-400" />
                              <span>{Number(p.avg_rating).toFixed(1)}</span>
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* ── Results toolbar ──────────────────────────────────── */}
              <div className="flex items-center justify-between gap-4 mb-4">

                {/* Left: count + active chips */}
                <div className="flex flex-col gap-2 min-w-0 flex-1">
                  <div className="flex items-center gap-3 flex-wrap">
                    <p className="text-[13px] text-ink-2 whitespace-nowrap shrink-0">
                      {isLoading ? (
                        <span className="text-ink-3">{t('common.loading')}</span>
                      ) : (
                        <>
                          <span className="text-[15px] font-bold text-ink">
                            {total.toLocaleString()}
                          </span>
                          {' '}
                          <span>
                            {total === 1 ? t('directory.result') : t('directory.results')}
                          </span>
                          {filters.city && (
                            <span className="text-ink-3"> in {filters.city}</span>
                          )}
                        </>
                      )}
                    </p>

                    {/* Active chips — desktop (inline with count) */}
                    <div className="hidden sm:block min-w-0">
                      <ActiveFilterChips
                        filters={filters}
                        categories={categories}
                        useNearMe={useNearMe}
                        updateFilter={updateFilter}
                        setUseNearMe={setUseNearMe}
                        geo={geo}
                        isNearMeActive={isNearMeActive}
                        radiusKm={radiusKm}
                        clearFilters={clearFilters}
                        onClearSearch={handleClearSearch}
                      />
                    </div>
                  </div>

                  {/* Active chips — mobile (below count) */}
                  <div className="sm:hidden">
                    <ActiveFilterChips
                      filters={filters}
                      categories={categories}
                      useNearMe={useNearMe}
                      updateFilter={updateFilter}
                      setUseNearMe={setUseNearMe}
                      geo={geo}
                      isNearMeActive={isNearMeActive}
                      radiusKm={radiusKm}
                      clearFilters={clearFilters}
                      onClearSearch={handleClearSearch}
                    />
                  </div>
                </div>

                {/* Right: controls */}
                <div className="flex items-center gap-2 shrink-0">
                  {/* Quick Near Me chip — desktop */}
                  <button
                    type="button"
                    onClick={() => {
                      if (!isNearMeActive) {
                        if (effectiveLat == null) {
                          geo.getLocation()
                        }
                        setUseNearMe(true)
                        updateFilter('page', 1)
                      } else {
                        setUseNearMe(false)
                        geo.clear?.()
                        updateFilter('page', 1)
                      }
                    }}
                    className={`
                      hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-[12px] font-medium
                      transition-all duration-150 cursor-pointer select-none
                      ${isNearMeActive
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-semibold shadow-xs'
                        : 'bg-surface border-border text-ink-2 hover:border-brand-border hover:bg-surface-2'
                      }
                    `}
                    aria-pressed={isNearMeActive}
                  >
                    <LocateFixed size={12} className={geo.loading ? 'animate-spin' : ''} aria-hidden="true" />
                    <span>{geo.loading ? 'Locating...' : isNearMeActive ? `Near me (${radiusKm}km)` : 'Near me'}</span>
                  </button>

                  {/* Quick Open Now chip — desktop */}
                  <button
                    type="button"
                    onClick={() => updateFilter('open_now', !filters.open_now)}
                    className={`
                      hidden sm:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg border text-[12px] font-medium
                      transition-all duration-150 cursor-pointer select-none
                      ${filters.open_now
                        ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-400 font-semibold shadow-xs'
                        : 'bg-surface border-border text-ink-2 hover:border-brand-border hover:bg-surface-2'
                      }
                    `}
                    aria-pressed={filters.open_now}
                  >
                    <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                      {filters.open_now && (
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" style={{ animationDuration: '2s' }} />
                      )}
                      <span className={`relative inline-flex rounded-full h-2 w-2 ${filters.open_now ? 'bg-emerald-500' : 'bg-ink-4'}`} />
                    </span>
                    <span>{t('directory.openNowOnly', 'Open now')}</span>
                  </button>

                  {/* Sort (custom advanced dropdown) */}
                  <SortDropdown
                    value={filters.sort}
                    onChange={v => updateFilter('sort', v)}
                    className="inline-block"
                  />

                  {/* View toggle — desktop */}
                  <div
                    className="hidden sm:flex items-center bg-surface border border-border rounded-lg overflow-hidden"
                    role="group"
                    aria-label="View mode"
                  >
                    {[
                      { mode: 'grid', icon: <LayoutGrid size={13} />, label: t('directory.gridView') },
                      { mode: 'list', icon: <List       size={13} />, label: t('directory.listView') },
                    ].map(({ mode, icon, label }) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setViewMode(mode)}
                        aria-pressed={viewMode === mode}
                        aria-label={label}
                        className={`
                          h-8 w-8 flex items-center justify-center
                          transition-colors duration-150
                          ${viewMode === mode
                            ? 'bg-ink text-surface font-semibold shadow-xs'
                            : 'text-ink-3 hover:bg-surface-2 hover:text-ink'
                          }
                        `}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>

                  {/* Map link — desktop */}
                  <Link
                    to="/directory/map"
                    className="
                      hidden sm:inline-flex items-center gap-1.5 h-8 px-3
                      border border-border rounded-lg
                      text-[12.5px] font-medium text-ink-2
                      hover:border-brand-border hover:text-brand hover:bg-brand-light/40
                      transition-all duration-150
                    "
                    aria-label="Switch to map view"
                  >
                    <Map size={13} />
                    {t('directory.openMap')}
                  </Link>

                  {/* Mobile: Filters + Sort + Map */}
                  <div className="flex items-center gap-1.5 lg:hidden">
                    <button
                      type="button"
                      onClick={() => setSheetOpen(true)}
                      className="
                        inline-flex items-center gap-1.5
                        h-8 px-3 rounded-lg border border-border
                        text-[12.5px] font-medium text-ink-2
                        hover:border-brand-border hover:text-ink
                        transition-all duration-150
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand
                      "
                      aria-label={`${t('directory.filters')}${activeFilterCount > 0 ? `, ${activeFilterCount}` : ''}`}
                    >
                      <SlidersHorizontal size={13} />
                      {t('directory.filters')}
                      {activeFilterCount > 0 && (
                        <span
                          className="
                            bg-brand text-white text-[10px] font-bold
                            w-4 h-4 rounded-full flex items-center justify-center shrink-0
                          "
                          aria-label={`${activeFilterCount} active filters`}
                        >
                          {activeFilterCount}
                        </span>
                      )}
                    </button>

                    {/* Map — mobile */}
                    <Link
                      to="/directory/map"
                      className="
                        h-8 w-8 flex items-center justify-center
                        border border-border rounded-lg
                        text-ink-2 hover:border-brand-border hover:text-brand
                        transition-all duration-150
                      "
                      aria-label="Map view"
                    >
                      <Map size={13} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* ── Results ──────────────────────────────────────────── */}
              <div className="w-full h-1 mb-2 overflow-hidden rounded-full" aria-hidden="true">
                {isFetching && profiles.length > 0 && (
                  <div className="w-full h-full bg-border/40 overflow-hidden">
                    <div className="h-full bg-ink/50 dark:bg-white/50 animate-pulse w-1/3 rounded-full mx-auto" />
                  </div>
                )}
              </div>
              {isLoading && profiles.length === 0 ? (
                /* Skeleton grid — mirrors real layout */
                viewMode === 'list' ? (
                  <div className="flex flex-col gap-2.5">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <SkeletonListCard key={i} />
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <SkeletonCard key={i} />
                    ))}
                  </div>
                )
              ) : profiles.length === 0 ? (
                <EmptyState
                  filters={filters}
                  categories={categories}
                  clearFilters={clearFilters}
                  updateFilter={updateFilter}
                />
              ) : viewMode === 'list' ? (
                <div className="flex flex-col gap-2.5" role="list" aria-label="Search results">
                  {profiles.map(profile => (
                    <div key={profile.id} role="listitem">
                      <ProfileListCard profile={profile} />
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  className="grid grid-cols-1 min-[420px]:grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4"
                  role="list"
                  aria-label="Search results"
                >
                  {profiles.map(profile => (
                    <div key={profile.id} role="listitem">
                      <ProfileCard profile={profile} />
                    </div>
                  ))}
                </div>
              )}

              {/* ── Pagination ───────────────────────────────────────── */}
              <Pagination
                page={filters.page}
                totalPages={totalPages}
                onPageChange={p => updateFilter('page', p)}
              />

              {/* ── Map discovery nudge ──────────────────────────────── */}
              {!isLoading && profiles.length > 0 && (
                <div className="mt-10 flex items-center justify-between gap-4 p-4 rounded-xl bg-surface border border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-light flex items-center justify-center shrink-0">
                      <Map size={15} className="text-brand" aria-hidden="true" />
                    </div>
                    <p className="text-[13px] text-ink-2">
                      <span className="font-semibold text-ink">{t('home.mapDiscovery')}.</span>
                      {' '}{t('home.mapDesc')}
                    </p>
                  </div>
                  <Link
                    to="/directory/map"
                    className="
                      shrink-0 inline-flex items-center gap-1
                      text-[13px] font-semibold text-brand
                      hover:text-brand-hover transition-colors duration-150
                      whitespace-nowrap
                    "
                  >
                    Open map <ArrowUpRight size={13} />                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {/* ══════════════════════════════════════════════════════════════════════
          § 3  MOBILE FILTER SHEET
          Full-height bottom-anchored panel. Sticky header + apply button.
          Backdrop closes on click.
      ══════════════════════════════════════════════════════════════════════ */}
      {sheetOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-50 bg-black/40 animate-fade-in"
            onClick={() => setSheetOpen(false)}
            aria-hidden="true"
          />

          {/* Sheet */}
          <div
            className="
              fixed inset-x-0 bottom-0 z-50
              bg-surface rounded-t-2xl shadow-2xl
              flex flex-col
              max-h-[90dvh]
              animate-fade-up
            "
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
          >
            {/* Sheet header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-border shrink-0">
              <h2 className="text-[16px] font-semibold text-ink">
                {t('directory.filters')}
                {activeFilterCount > 0 && (
                  <span className="ml-2 text-[12px] font-bold text-brand">
                    ({activeFilterCount})
                  </span>
                )}
              </h2>
              <div className="flex items-center gap-3">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={() => { clearFilters(); setSheetOpen(false) }}
                    className="text-[13px] text-danger hover:opacity-80 hover:no-underline transition-opacity"
                  >
                    {t('directory.clearAll')}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  className="
                    w-8 h-8 flex items-center justify-center rounded-lg
                    text-ink-2 hover:bg-surface-2 hover:text-ink
                    transition-colors duration-150
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand
                  "
                  aria-label="Close filters"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Sort row — mobile only */}
            <div className="px-5 py-3 border-b border-border shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-3 mb-2">
                {t('directory.sort')}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {SORT_OPTIONS_CONFIG.map(o => {
                  const isSelected = filters.sort === o.value
                  const Icon = o.icon
                  return (
                    <button
                      key={o.value}
                      type="button"
                      onClick={() => updateFilter('sort', o.value)}
                      className={`
                        flex items-center gap-2 px-3 py-2 rounded-xl text-left border
                        transition-all duration-150 cursor-pointer
                        ${isSelected
                          ? 'bg-brand text-white border-brand font-semibold shadow-xs'
                          : 'bg-canvas text-ink-2 border-border hover:border-brand-border'
                        }
                      `}
                      aria-pressed={isSelected}
                    >
                      <Icon size={14} className={isSelected ? 'text-white' : 'text-ink-3'} />
                      <span className="text-[12px] truncate">
                        {t(o.labelKey, o.defaultLabel)}
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Scrollable filter body */}
            <div className="flex-1 overflow-y-auto px-5 py-2">
              <FilterPanel {...filterPanelProps} />
            </div>

            {/* Sticky apply button */}
            <div className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 border-t border-border shrink-0">
              <Button variant="primary" fullWidth size="lg" onClick={() => setSheetOpen(false)} className="rounded-xl font-semibold">
                {isLoading ? '…' : `${total.toLocaleString()} ${total === 1 ? t('directory.result') : t('directory.results')}`}
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
