export default function WulfLoader({
  visible,
  fullscreen = false,
  isLoading = false,
  animationKey,
  label = 'Loading...',
}) {
  const positionClass = fullscreen ? 'fixed inset-0 z-50' : 'absolute inset-0 z-20';
  const emblemAnimationClass = isLoading ? 'wulf-emblem-loading' : 'wulf-emblem-intro';
  const transitionDurationClass = isLoading ? 'duration-500' : 'duration-700';

  return (
    <div
      role={isLoading ? 'status' : undefined}
      aria-live={isLoading ? 'polite' : undefined}
      aria-hidden={isLoading ? undefined : 'true'}
      className={`${positionClass} bg-light-primary dark:bg-dark-surface-container-lowest flex items-center justify-center transition-opacity ${transitionDurationClass} ease-out ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      {isLoading && <span className="sr-only">{label}</span>}
      <svg
        key={animationKey}
        viewBox="0 0 32 32"
        aria-hidden="true"
        className={`${emblemAnimationClass} w-24 h-24 md:w-28 md:h-28 text-light-on-primary dark:text-dark-primary fill-current transition-transform ${transitionDurationClass} ease-out ${
          visible ? 'scale-100' : 'scale-105'
        }`}
      >
        <path
          fillRule="evenodd"
          d="M30.0,17.52L23.5,14.11L25.93,13.69L20.42,11.49L20.79,6.81L15.56,10.69L9.25,12.56L7.89,14.67L2.0,16.96L3.31,19.2L5.88,21.07L12.1,21.45L15.74,25.19L25.28,17.89L30.0,17.85Z M14.06,12.84L12.14,15.51L9.57,14.95L13.97,12.8Z M15.93,6.81L11.68,11.12L15.14,10.09L15.88,9.53Z"
        />
      </svg>
    </div>
  );
}
