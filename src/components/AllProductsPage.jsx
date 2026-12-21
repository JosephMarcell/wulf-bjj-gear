import { useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

const COLLECTION_FILTERS = [
  { id: 'all', label: 'All', kicker: 'Full Catalog', heading: 'All Products.' },
  { id: 'new', label: 'New Arrivals', kicker: 'New Arrivals', heading: 'Fresh Off The Line.' },
  { id: 'core', label: 'Core', kicker: '00 · Core Collection', heading: 'The Core Drop.' },
  { id: 'ranked', label: 'Ranked', kicker: '02 · IBJJF Ranked Series', heading: 'Ranked Competitor.' },
  { id: 'sale', label: 'Sale', kicker: 'Archive Sale', heading: 'Last Chance Prices.' },
];

const CATEGORY_FILTERS = [
  { id: 'all', label: 'All Gear' },
  { id: 'rashguard', label: 'Rashguards' },
  { id: 'shorts', label: 'Shorts' },
  { id: 'spats', label: 'Spats' },
  { id: 'kit', label: 'No-Gi Kits' },
];

const SORT_OPTIONS = [
  { id: 'featured', label: 'Featured' },
  { id: 'price-asc', label: 'Price: Low to High' },
  { id: 'price-desc', label: 'Price: High to Low' },
];

const parsePrice = (price) => Number(String(price).replace(/[^0-9.]/g, '')) || 0;

/**
 * Full catalog view with collection, category, and price sorting controls.
 */
export default function AllProductsPage({
  initialFilter = 'all',
  onBack,
  onQuickAdd,
  onSelectProduct,
}) {
  const [collectionFilter, setCollectionFilter] = useState(initialFilter);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  const activeCollectionMeta =
    COLLECTION_FILTERS.find((item) => item.id === collectionFilter) || COLLECTION_FILTERS[0];

  const filteredProducts = useMemo(() => {
    const items = PRODUCTS.filter((product) => {
      const matchesCollection =
        collectionFilter === 'all' ||
        product.collection === collectionFilter ||
        product.tags?.includes(collectionFilter);
      const matchesCategory = categoryFilter === 'all' || product.category === categoryFilter;
      return matchesCollection && matchesCategory;
    });

    if (sortBy === 'price-asc') {
      return [...items].sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    }
    if (sortBy === 'price-desc') {
      return [...items].sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    }
    return items;
  }, [collectionFilter, categoryFilter, sortBy]);

  const handleResetFilters = () => {
    setCollectionFilter('all');
    setCategoryFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface">
      {/* Top Breadcrumb & Back Bar */}
      <div className="border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-lg md:px-xl py-md flex flex-wrap items-center justify-between gap-md">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-xs font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:opacity-65 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Home</span>
          </button>

          <nav
            aria-label="Breadcrumb"
            className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider flex items-center gap-xs"
          >
            <button
              type="button"
              onClick={onBack}
              className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              WULF
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface dark:text-dark-on-surface">
              {activeCollectionMeta.label === 'All' ? 'All Products' : activeCollectionMeta.label}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Catalog Header + Filter Bar + Grid */}
      <section className="max-w-7xl mx-auto px-lg md:px-xl py-2xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-md pb-xl border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-col gap-xs">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
              {activeCollectionMeta.kicker}
            </span>
            <h1 className="font-headline text-headline-lg md:text-display-md text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
              {activeCollectionMeta.heading}
            </h1>
          </div>

          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'}
          </span>
        </div>

        {/* Filter & Sort Controls */}
        <div className="py-lg flex flex-col lg:flex-row lg:items-center justify-between gap-md border-b border-light-outline-variant dark:border-dark-outline-variant mb-xl">
          <div className="flex flex-wrap items-center gap-xs" role="group" aria-label="Filter by collection">
            {COLLECTION_FILTERS.map((filter) => {
              const isActive = collectionFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setCollectionFilter(filter.id)}
                  className={`px-md py-xs border font-label text-label-md uppercase tracking-wider rounded-none transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                    isActive
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                      : 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-md">
            <div className="flex flex-wrap items-center gap-xs" role="group" aria-label="Filter by category">
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = categoryFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setCategoryFilter(cat.id)}
                    className={`px-sm py-xs font-mono text-mono-sm uppercase tracking-wider transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                      isActive
                        ? 'text-light-on-surface dark:text-dark-on-surface underline underline-offset-4 font-semibold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>

            <label className="inline-flex items-center gap-xs">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="px-sm py-xs border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-md lg:gap-lg items-stretch">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                alt={product.alt}
                sizes={product.sizes}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        ) : (
          <div className="py-3xl px-lg border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col items-center text-center gap-md">
            <p className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface uppercase">
              No Gear Matches This Filter
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-md">
              Try clearing the category or collection filter to view the complete WULF BJJ lineup.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center justify-center bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-xl py-md rounded-none font-label text-label-lg font-bold uppercase tracking-wider hover:opacity-85 transition-opacity duration-state-change"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
