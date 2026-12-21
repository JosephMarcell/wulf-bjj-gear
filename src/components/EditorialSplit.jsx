export default function EditorialSplit({ onShopNewArrivals, onShopSale }) {
  return (
    <section
      id="craft"
      className="w-full border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface"
    >
      <div className="w-full flex flex-col md:flex-row justify-between gap-xs bg-light-surface dark:bg-dark-surface">
        {/* Left Panel: New Arrivals */}
        <div className="relative w-full md:w-1/2 min-h-[380px] md:min-h-[420px] bg-light-inverse-surface dark:bg-dark-surface-container-lowest overflow-hidden group flex items-center">
          <img
            src="/images/split_new_arrivals.jpg"
            alt="BJJ athlete wearing WULF matte black long-sleeve compression rashguard"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-light-primary/45 dark:bg-dark-surface-container-lowest/45" />
          <div className="relative z-10 w-full px-xl md:px-2xl py-2xl flex flex-col items-start gap-md max-w-lg">
            <span className="font-label text-label-md text-light-on-primary dark:text-dark-primary uppercase tracking-widest">
              New Arrivals
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary dark:text-dark-primary uppercase text-balance">
              Fresh Off The Line.
            </h2>
            <p className="font-body text-body-md text-light-on-primary/90 dark:text-dark-on-surface text-pretty">
              The latest 240 GSM rashguards, spats, and No-Gi shorts. First in, first gone.
            </p>
            <div className="pt-sm">
              <button
                type="button"
                onClick={() => onShopNewArrivals?.()}
                className="inline-flex items-center justify-center gap-sm bg-light-on-primary dark:bg-dark-primary text-light-primary dark:text-dark-on-primary px-xl py-md rounded-none uppercase tracking-wider transition-opacity duration-state-change ease-state-change hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary dark:focus-visible:outline-dark-primary"
              >
                <span className="font-label text-label-lg font-bold">Shop New Arrivals</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: Sale */}
        <div className="relative w-full md:w-1/2 min-h-[380px] md:min-h-[420px] bg-light-inverse-surface dark:bg-dark-surface-container-lowest overflow-hidden group flex items-center">
          <img
            src="/images/split_sale_rack.jpg"
            alt="WULF BJJ rashguards and No-Gi shorts hanging on a matte black garment rack"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-light-primary/55 dark:bg-dark-surface-container-lowest/55" />
          <div className="relative z-10 w-full px-xl md:px-2xl py-2xl flex flex-col items-start gap-md max-w-lg">
            <span className="font-label text-label-md text-light-on-primary dark:text-dark-primary uppercase tracking-widest">
              Sale
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md text-light-on-primary dark:text-dark-primary uppercase text-balance">
              Last Chance Prices.
            </h2>
            <p className="font-body text-body-md text-light-on-primary/90 dark:text-dark-on-surface text-pretty">
              Final markdowns on select rashguards and No-Gi kits. While stock lasts.
            </p>
            <div className="pt-sm">
              <button
                type="button"
                onClick={() => onShopSale?.()}
                className="inline-flex items-center justify-center gap-sm bg-light-on-primary dark:bg-dark-primary text-light-primary dark:text-dark-on-primary px-xl py-md rounded-none uppercase tracking-wider transition-opacity duration-state-change ease-state-change hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary dark:focus-visible:outline-dark-primary"
              >
                <span className="font-label text-label-lg font-bold">Shop Sale</span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
