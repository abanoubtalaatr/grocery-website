import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ProductCard } from '@/components/home/ProductCard'
import { HomeBenefitsStrip } from '@/components/layout/HomeBenefitsStrip'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { paths } from '@/constants/paths'
import {
  type CatalogProduct,
  fetchBestSells,
  fetchHotMeals,
  fetchNewProducts,
} from '@/lib/api/mealsApi'
import { cn } from '@/lib/cn'

type SourceType = 'hot' | 'new' | 'best'

type CatalogItem = CatalogProduct & { source: SourceType }

function dedupeById(items: CatalogItem[]) {
  const seen = new Set<string>()
  return items.filter((item) => {
    const key = `${item.id}:${item.name.toLowerCase()}`
    if (seen.has(key)) {
      return false
    }
    seen.add(key)
    return true
  })
}

export function CategoriesPage() {
  const [allItems, setAllItems] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  useEffect(() => {
    let cancelled = false

    async function run() {
      setLoading(true)
      setError(null)

      const [hotResult, newResult, bestResult] = await Promise.allSettled([
        fetchHotMeals(),
        fetchNewProducts(),
        fetchBestSells(),
      ])

      if (cancelled) {
        return
      }

      const merged: CatalogItem[] = []

      if (hotResult.status === 'fulfilled') {
        hotResult.value.forEach((item) => merged.push({ ...item, source: 'hot' }))
      }
      if (newResult.status === 'fulfilled') {
        newResult.value.forEach((item) => merged.push({ ...item, source: 'new' }))
      }
      if (bestResult.status === 'fulfilled') {
        bestResult.value.forEach((item) => merged.push({ ...item, source: 'best' }))
      }

      if (
        hotResult.status === 'rejected' &&
        newResult.status === 'rejected' &&
        bestResult.status === 'rejected'
      ) {
        setError('Could not load categories right now. Please try again in a moment.')
        setAllItems([])
      } else {
        setAllItems(dedupeById(merged))
      }

      setLoading(false)
    }

    void run()
    return () => {
      cancelled = true
    }
  }, [])

  const categoryOptions = useMemo(() => {
    const dynamic = Array.from(
      new Set(
        allItems
          .map((item) => item.categoryLabel.trim())
          .filter((label) => label.length > 0),
      ),
    )
      .sort((a, b) => a.localeCompare(b))
      .slice(0, 10)

    return ['All', ...dynamic]
  }, [allItems])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') {
      return allItems
    }
    return allItems.filter(
      (item) => item.categoryLabel.toLowerCase() === activeCategory,
    )
  }, [activeCategory, allItems])

  return (
    <div className="bg-white flex min-h-svh w-full flex-col">
      <SiteHeader />
      <main className="flex-1">
        <section
          className="relative isolate overflow-hidden px-4 py-16 md:py-20 h-[400px] md:h-auto"
          style={{
            backgroundImage: `url(${import.meta.env.BASE_URL.replace(/\/$/, '')}/categories-hero.jpg)`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
            height: '400px',
          }}
          aria-labelledby="categories-hero-title"
        >
          <div
            className="absolute inset-0 -z-10"
            style={{ backgroundColor: '#232832C7' }}
            aria-hidden
          />
          <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
            
            <p className="text-sm font-semibold text-white">
              <Link to={paths.home} className="hover:text-sky-300 transition">
                Home
              </Link>
              <span className="mx-2 text-white/60">/</span>
              <span className="text-sky-300">Shop</span>
            </p>
            <div>
              <p className="text-sm font-semibold tracking-wide text-white/90">
                 WELCOME TO OUR COMPANY
              </p>
              <h1
                id="categories-hero-title"
                className="mt-2 text-5xl font-bold text-[#00A6FF] md:text-6xl"
              >
                Shop
              </h1>
            </div>
          </div>
        </section>

        <section className="bg-grocery-50/40 border-grocery-100 border-b px-4 py-8">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-grocery-900 mt-2 text-3xl font-bold">
              Shop by Categories
            </h2>
            <p className="text-grocery-600 mt-2 text-sm">
              Browse items from hot deals, new products, and best sells.
            </p>
            <div className="mt-5 flex gap-2 overflow-x-auto pb-1">
              {categoryOptions.map((label) => {
                const value = label.toLowerCase()
                const active = activeCategory === value
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setActiveCategory(value)}
                    className={cn(
                      'shrink-0 rounded-full px-4 py-2 text-sm font-medium transition',
                      active
                        ? 'bg-grocery-900 text-white'
                        : 'bg-white text-grocery-700 border-grocery-200 border hover:bg-grocery-100',
                    )}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <section className="px-4 py-10">
          <div className="mx-auto max-w-6xl">
            {loading && (
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                {Array.from({ length: 10 }).map((_, i) => (
                  <li
                    key={i}
                    className="border-grocery-100 bg-white rounded-2xl border p-3 shadow-sm"
                  >
                    <div className="bg-grocery-100 aspect-square w-full animate-pulse rounded-xl" />
                    <div className="bg-grocery-100 mt-3 h-3 w-1/3 animate-pulse rounded" />
                    <div className="bg-grocery-100 mt-2 h-4 w-4/5 animate-pulse rounded" />
                    <div className="bg-grocery-100 mt-3 h-9 w-full animate-pulse rounded-lg" />
                  </li>
                ))}
              </ul>
            )}

            {!loading && error && <p className="text-grocery-600 text-sm">{error}</p>}

            {!loading && !error && filteredItems.length === 0 && (
              <p className="text-grocery-600 text-sm">No products found for this category.</p>
            )}

            {!loading && filteredItems.length > 0 && (
              <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
                {filteredItems.map((item) => (
                  <li key={`${item.source}-${item.id}`}>
                    <ProductCard meal={item} />
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>
      <HomeBenefitsStrip />
      <SiteFooter />
    </div>
  )
}
