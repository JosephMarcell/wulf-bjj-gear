import { RANKED_PRODUCTS } from '../data/products';
import ProductCard from './ProductCard';

export default function RankedSeries({ onQuickAdd, onSelectProduct }) {
  return (
    <section
      id="ranked-competitor-series"
      className="max-w-7xl mx-auto px-lg md:px-xl py-2xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-xs mb-xl">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
          02 · IBJJF Ranked Series
        </span>
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
          Ranked Competitor Rashguards.
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-md items-stretch">
        {RANKED_PRODUCTS.map((product, index) => (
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
              index === RANKED_PRODUCTS.length - 1 && RANKED_PRODUCTS.length % 2 === 1
                ? 'col-span-2 sm:col-span-1'
                : ''
            }
          />
        ))}
      </div>
    </section>
  );
}
