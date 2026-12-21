import { SEASON_DROPS } from '../data/seasons';

export default function SeasonalReleases({ onShopNow }) {
  return (
    <section
      id="seasons"
      className="max-w-7xl mx-auto px-lg md:px-xl py-2xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col gap-xs mb-xl">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
          01 · Seasonal Releases
        </span>
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
          Season Drops. Curated Kits.
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-lg items-stretch">
        {SEASON_DROPS.map((drop) => (
          <div key={drop.id} className="flex flex-col gap-md h-full">
            <div
              className={`relative aspect-[3/4] overflow-hidden group border border-transparent dark:border-dark-outline-variant ${
                drop.isIconCard
                  ? 'bg-light-primary dark:bg-dark-surface-container-lowest flex items-center justify-center p-xl'
                  : 'bg-light-surface-container-low dark:bg-dark-surface-container-low'
              }`}
            >
              <img
                src={drop.image}
                alt={drop.alt}
                className={
                  drop.isIconCard
                    ? 'w-28 h-28 object-contain invert transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105'
                    : 'w-full h-full object-cover object-center transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105'
                }
              />
            </div>
            <h3 className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface text-center">
              {drop.title}
            </h3>
            <button
              type="button"
              onClick={() => onShopNow?.()}
              className="mt-auto w-full inline-flex items-center justify-center bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-lg py-md rounded-none uppercase tracking-wider transition-all duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="font-label text-label-lg font-bold">Shop Now</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
