import { RANKED_PRODUCTS } from '../data/wulfData';

export default function RankedSeries({ onQuickAdd }) {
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
        {RANKED_PRODUCTS.map((product) => (
          <div
            key={product.id}
            className={`group flex flex-col gap-sm h-full ${product.colSpanClass || ''}`}
          >
            <div className="relative bg-light-surface-container-low dark:bg-dark-surface-container-low border border-transparent dark:border-dark-outline-variant aspect-[3/4] overflow-hidden">
              <img
                src={product.image}
                alt={product.alt}
                className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
              />
              <button
                type="button"
                onClick={() => onQuickAdd(product.name)}
                className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 absolute bottom-sm left-sm right-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary py-sm px-md font-label text-label-md uppercase tracking-wider transition-opacity duration-state-change hover:bg-light-primary-container dark:hover:opacity-85"
              >
                + Quick Add
              </button>
            </div>
            <div className="flex flex-col gap-xs pt-xs">
              <h3 className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface leading-snug">
                {product.name}
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {product.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
