import { useEffect, useState } from 'react';

export default function Hero() {
  const [introDone, setIntroDone] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 200 : 1400;
    const timer = setTimeout(() => {
      setIntroDone(true);
    }, delay);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full bg-light-inverse-surface dark:bg-dark-surface-container-lowest overflow-hidden">
      <video
        autoPlay
        loop
        muted
        playsInline
        aria-label="WULF BJJ GEAR hero highlight video"
        className="hero-motion opacity-70 w-full min-h-[520px] md:min-h-[620px] max-h-[680px] object-cover object-center block"
      >
        <source src="/videos/hero_loop.mp4" type="video/mp4" />
      </video>

      {/* Hero Text Overlay */}
      <div className="absolute inset-0 bg-light-primary/40 dark:bg-dark-surface-container-lowest/40 flex items-end">
        <div
          className={`w-full max-w-7xl mx-auto px-lg md:px-xl py-3xl md:py-4xl flex flex-col sm:flex-row sm:items-end justify-between gap-lg transition-all duration-surface-enter ease-surface-enter ${
            introDone ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
          }`}
        >
          <div className="flex flex-col items-start gap-md max-w-3xl">
            <span className="font-label text-label-md text-light-on-primary dark:text-dark-primary uppercase">
              WULF BJJ GEAR
            </span>
            <h1 className="font-display text-display-md md:text-[72px] md:leading-[78px] md:tracking-[-0.02em] text-light-on-primary dark:text-dark-primary uppercase text-balance">
              Built for performance
            </h1>
            <div className="pt-sm">
              <a
                href="#rashguards"
                className="inline-flex items-center justify-center bg-light-on-primary dark:bg-dark-primary text-light-primary dark:text-dark-on-primary px-xl py-md rounded-none uppercase tracking-wider transition-opacity duration-state-change ease-state-change hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary dark:focus-visible:outline-dark-primary"
              >
                <span className="font-label text-label-lg font-bold">SHOP NOW</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Initial Brand Emblem Intro Overlay */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 z-20 bg-light-primary dark:bg-dark-surface-container-lowest flex items-center justify-center transition-opacity duration-500 ease-out ${
          introDone ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          className={`wulf-emblem-intro w-24 h-24 md:w-28 md:h-28 text-light-on-primary dark:text-dark-primary fill-current transition-transform duration-500 ease-out ${
            introDone ? 'scale-105' : 'scale-100'
          }`}
        >
          <path
            fillRule="evenodd"
            d="M30.0,17.52L23.5,14.11L25.93,13.69L20.42,11.49L20.79,6.81L15.56,10.69L9.25,12.56L7.89,14.67L2.0,16.96L3.31,19.2L5.88,21.07L12.1,21.45L15.74,25.19L25.28,17.89L30.0,17.85Z M14.06,12.84L12.14,15.51L9.57,14.95L13.97,12.8Z M15.93,6.81L11.68,11.12L15.14,10.09L15.88,9.53Z"
          />
        </svg>
      </div>
    </section>
  );
}
