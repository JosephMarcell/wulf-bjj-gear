import { CORE_PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function CoreCollection({ onQuickAdd, onSelectProduct, onShopAll }) {
  return (
    <section
      id="rashguards"
      className="max-w-7xl mx-auto px-lg md:px-xl py-2xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-xs mb-xl">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
          00 · Core Collection
        </span>
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
          The Core Drop. Every Category.
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-md items-stretch">
        {CORE_PRODUCTS.map((product, index) => (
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
            className={
              index === CORE_PRODUCTS.length - 1 && CORE_PRODUCTS.length % 2 === 1
                ? 'col-span-2 sm:col-span-1'
                : ''
            }
          />
        ))}
      </div>

      <div className="flex justify-center pt-xl">
        <button
          type="button"
          onClick={() => onShopAll?.()}
          className="inline-flex items-center justify-center bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-2xl py-md rounded-none uppercase tracking-wider transition-all duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <span className="font-label text-label-lg font-bold">Shop All</span>
        </button>
      </div>
    </section>
  );
}
