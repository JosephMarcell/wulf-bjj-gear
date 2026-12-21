const WULF_LETTERS = [
  { d: 'M0 0H11.5L18.5 23.5L25 0H33L39.5 23.5L46.5 0H58L45.5 38H34L29 19L24 38H12.5L0 0Z' },
  { transform: 'translate(1.4, 0)', d: 'M59.5 0H70.5V27H92.5V0H103.5V38H67.5L59.5 30V0Z' },
  { transform: 'translate(2.8, 0)', d: 'M105 0H116V27.5H142L136 38H105V0Z' },
  { transform: 'translate(4.2, 0)', d: 'M143.5 0H184L178 10.5H154.5V15.5H175L169.5 25.5H154.5V38H143.5V0Z' },
];

const BJJ_GEAR_LETTERS = [
  {
    d: 'M206 0H242L248 6V14L243 18.5L250 23.5V31L243 38H206V0ZM217 9V15H237V9H217ZM217 23V29H239V23H217Z',
    evenOdd: true,
  },
  { d: 'M254.5 23H265.5V27H279.5V0H290.5V38H262.5L254.5 30V23Z' },
  { d: 'M295 23H306V27H320V0H331V38H303L295 30V23Z' },
  { d: 'M357 0H393L387 9.5H360V28.5H382V24H371V16H393V38H357L349 30V8L357 0Z' },
  { d: 'M397.5 0H437.5L432 9.5H408.5V14.5H429.5L424.5 23.5H408.5V28.5H437.5L432 38H397.5V0Z' },
  {
    d: 'M458.5 0H471.5L488 38H476.5L473.25 30.5H456.75L453.5 38H442L458.5 0ZM465 11.5L460.5 22H469.5L465 11.5Z',
    evenOdd: true,
  },
  {
    d: 'M492.5 0H529.5L535.5 6V17L528.5 22.5L536.5 38H524.5L517 23H503.5V38H492.5V0ZM503.5 9V15H524.5V9H503.5Z',
    evenOdd: true,
  },
];

/**
 * Geometric wolf head emblem SVG.
 */
export function WulfEmblem({ className = '', ...props }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" {...props}>
      <path
        fillRule="evenodd"
        d="M30.0,17.52L23.5,14.11L25.93,13.69L20.42,11.49L20.79,6.81L15.56,10.69L9.25,12.56L7.89,14.67L2.0,16.96L3.31,19.2L5.88,21.07L12.1,21.45L15.74,25.19L25.28,17.89L30.0,17.85Z M14.06,12.84L12.14,15.51L9.57,14.95L13.97,12.8Z M15.93,6.81L11.68,11.12L15.14,10.09L15.88,9.53Z"
      />
    </svg>
  );
}

/**
 * Horizontal brand logo lockup (wolf emblem + WULF wordmark) shared by Header and Footer.
 */
export function WulfLogoLockup() {
  return (
    <>
      <WulfEmblem className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 fill-current shrink-0" />
      <WulfWordmark className="h-4 sm:h-5 md:h-6 w-auto fill-current shrink-0" />
    </>
  );
}

/**
 * Heavy-weight italic angular wordmark for WULF and WULF BJJ GEAR.
 */
export default function WulfWordmark({ full = false, className = '', ...props }) {
  return (
    <svg
      viewBox={full ? '-2 -1.5 552 41' : '-2 -1.5 206 41'}
      className={className}
      role="img"
      aria-label={full ? 'WULF BJJ GEAR' : 'WULF'}
      {...props}
    >
      <g
        transform="translate(10, 0) skewX(-14)"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="miter"
        strokeMiterlimit="6"
        paintOrder="stroke fill"
      >
        {WULF_LETTERS.map(({ d, transform }, index) => (
          <path key={`wulf-${index}`} transform={transform} d={d} />
        ))}
        {full &&
          BJJ_GEAR_LETTERS.map(({ d, evenOdd }, index) => (
            <path key={`bjj-gear-${index}`} d={d} fillRule={evenOdd ? 'evenodd' : undefined} />
          ))}
      </g>
    </svg>
  );
}
