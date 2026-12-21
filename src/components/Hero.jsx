import { useCallback, useEffect, useRef, useState } from 'react';
import WulfLoader from './WulfLoader';
import WulfWordmark from './WulfWordmark';

export default function Hero({ onShopNow }) {
  const [introDone, setIntroDone] = useState(false);
  const [loopKey, setLoopKey] = useState(0);
  const videoRef = useRef(null);
  const timerRef = useRef(null);

  const scheduleIntroHide = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const delay = prefersReducedMotion ? 200 : 2000;
    timerRef.current = setTimeout(() => {
      setIntroDone(true);
    }, delay);
  }, []);

  useEffect(() => {
    scheduleIntroHide();
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [scheduleIntroHide]);

  const handleVideoEnded = () => {
    setIntroDone(false);
    setLoopKey((prev) => prev + 1);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
    scheduleIntroHide();
  };

  const revealClass = (delayClass) =>
    `transition-all duration-500 ease-surface-enter motion-reduce:transition-none motion-reduce:translate-y-0 ${
      introDone ? `opacity-100 translate-y-0 ${delayClass}` : 'opacity-0 translate-y-4 delay-0'
    }`;

  return (
    <section className="relative w-full bg-light-inverse-surface dark:bg-dark-surface-container-lowest overflow-hidden">
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        onEnded={handleVideoEnded}
        aria-label="WULF BJJ GEAR hero highlight video"
        className="hero-motion opacity-70 w-full min-h-[520px] md:min-h-[620px] max-h-[680px] object-cover object-center block"
      >
        <source src="/videos/hero_loop.mp4" type="video/mp4" />
      </video>

      {/* Hero Text Overlay */}
      <div className="absolute inset-0 bg-light-primary/40 dark:bg-dark-surface-container-lowest/40 flex items-end">
        <div className="w-full max-w-7xl mx-auto px-lg md:px-xl py-3xl md:py-4xl flex flex-col sm:flex-row sm:items-end justify-between gap-lg">
          <div className="flex flex-col items-start gap-md max-w-3xl">
            <WulfWordmark
              full
              className={`h-3.5 sm:h-4 md:h-5 w-auto max-w-full text-light-on-primary dark:text-dark-primary fill-current shrink-0 ${revealClass('delay-0')}`}
            />
            <h1
              className={`font-display text-display-md md:text-[72px] md:leading-[78px] md:tracking-[-0.02em] text-light-on-primary dark:text-dark-primary uppercase text-balance ${revealClass('delay-100')}`}
            >
              Built for performance
            </h1>
            <div className={`pt-sm ${revealClass('delay-200')}`}>
              <button
                type="button"
                onClick={() => onShopNow?.()}
                className="inline-flex items-center justify-center bg-light-on-primary dark:bg-dark-primary text-light-primary dark:text-dark-on-primary px-xl py-md rounded-none uppercase tracking-wider transition-opacity duration-state-change ease-state-change hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-on-primary dark:focus-visible:outline-dark-primary"
              >
                <span className="font-label text-label-lg font-bold">SHOP NOW</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Initial Brand Emblem Intro Overlay */}
      <WulfLoader visible={!introDone} animationKey={loopKey} />
    </section>
  );
}
