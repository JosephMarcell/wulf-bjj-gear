export default function Footer() {
  return (
    <footer
      id="footer"
      className="bg-light-inverse-surface dark:bg-dark-surface-container-lowest text-light-inverse-on-surface dark:text-dark-on-surface py-2xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-lg md:px-xl grid grid-cols-1 md:grid-cols-12 gap-xl">
        <div className="md:col-span-6 flex flex-col gap-md">
          <div className="inline-flex items-center gap-md">
            <img src="/images/wulf_icon.svg" alt="WULF emblem" className="w-8 h-8 invert" />
            <span className="font-headline text-headline-md text-light-inverse-on-surface dark:text-dark-on-surface uppercase">
              WULF BJJ GEAR
            </span>
          </div>
          <p className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant max-w-prose">
            Minimalist monochrome grappling apparel built for discipline, durability, and quiet dominance on the mat.
          </p>
        </div>

        <div className="md:col-span-3 flex flex-col gap-sm">
          <span className="font-label text-label-md text-light-inverse-on-surface dark:text-dark-on-surface uppercase mb-xs">
            Shop
          </span>
          <a
            href="#rashguards"
            className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant hover:text-light-inverse-on-surface dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Long Sleeve
          </a>
          <a
            href="#rashguards"
            className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant hover:text-light-inverse-on-surface dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Short Sleeve
          </a>
          <a
            href="#rashguards"
            className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant hover:text-light-inverse-on-surface dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Grappling Spats
          </a>
        </div>

        <div className="md:col-span-3 flex flex-col gap-sm">
          <span className="font-label text-label-md text-light-inverse-on-surface dark:text-dark-on-surface uppercase mb-xs">
            Support
          </span>
          <a
            href="#craft"
            className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant hover:text-light-inverse-on-surface dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Size Guide
          </a>
          <a
            href="#craft"
            className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant hover:text-light-inverse-on-surface dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Shipping &amp; Returns
          </a>
          <a
            href="#craft"
            className="font-body text-body-md text-light-outline-variant dark:text-dark-on-surface-variant hover:text-light-inverse-on-surface dark:hover:text-dark-primary transition-colors duration-state-change"
          >
            Care Instructions
          </a>
        </div>
      </div>
    </footer>
  );
}
