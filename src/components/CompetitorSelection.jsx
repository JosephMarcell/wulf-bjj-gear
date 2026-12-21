export default function CompetitorSelection() {
  return (
    <section
      id="competitor-selection"
      className="relative w-full min-h-[560px] md:min-h-[900px] bg-light-inverse-surface dark:bg-dark-surface-container-lowest overflow-hidden flex items-end border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <img
        src="/images/competitor_selection_standing_banner.jpg"
        alt="Two BJJ athletes standing upright facing forward in a relaxed stance wearing WULF black and red black belt and matte black compression rashguards"
        className="absolute inset-0 w-full h-full object-cover object-top"
      />
      <div className="absolute inset-0 bg-light-primary/35 dark:bg-dark-surface-container-lowest/35" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-lg md:px-xl py-2xl md:py-3xl flex flex-col md:flex-row md:items-end justify-between gap-lg">
        <div className="flex flex-col items-start gap-sm max-w-2xl">
          <span className="font-label text-label-md text-light-on-primary dark:text-dark-primary uppercase tracking-widest">
            Pro Athlete Kit
          </span>
          <h2 className="font-display text-display-md-mobile md:text-display-lg font-bold text-light-on-primary dark:text-dark-primary uppercase text-balance leading-none">
            Competitor Selection
          </h2>
          <p className="font-label text-label-md text-light-on-primary/90 dark:text-dark-on-surface uppercase tracking-wider pt-xs">
            Rash Guard / No-Gi Shorts / Grappling Spats
          </p>
        </div>
        <div className="shrink-0">
          <a
            href="#ranked-competitor-series"
            className="inline-flex items-center justify-center gap-sm bg-light-on-primary dark:bg-dark-primary text-light-primary dark:text-dark-on-primary px-xl py-md rounded-none uppercase tracking-wider transition-opacity duration-state-change ease-state-change hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="font-label text-label-lg font-bold">Shop Competitor Selection</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
