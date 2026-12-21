import { useEffect, useState } from 'react';

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export default function ProductCard({
  id,
  name,
  price,
  image,
  alt,
  sizes = DEFAULT_SIZES,
  onQuickAdd,
  onSelect,
  className = '',
}) {
  const [isSelectingSize, setIsSelectingSize] = useState(false);
  const [addedSize, setAddedSize] = useState(null);

  useEffect(() => {
    if (!addedSize) return undefined;
    const timer = window.setTimeout(() => setAddedSize(null), 1500);
    return () => window.clearTimeout(timer);
  }, [addedSize]);

  const availableSizes = sizes?.length ? sizes : DEFAULT_SIZES;

  const handleOpenSizePicker = (e) => {
    e.stopPropagation();
    setAddedSize(null);
    setIsSelectingSize(true);
  };

  const handleCloseSizePicker = (e) => {
    e?.stopPropagation();
    setIsSelectingSize(false);
  };

  const handlePickSize = (e, size) => {
    e.stopPropagation();
    onQuickAdd?.(id, size);
    setIsSelectingSize(false);
    setAddedSize(size);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isSelectingSize) {
      e.stopPropagation();
      setIsSelectingSize(false);
    }
  };

  const isOverlayPinned = isSelectingSize || Boolean(addedSize);

  return (
    <div
      className={`group flex flex-col gap-sm h-full ${className}`}
      onMouseLeave={() => setIsSelectingSize(false)}
      onKeyDown={handleKeyDown}
    >
      <div className="relative bg-light-surface-container-low dark:bg-dark-surface-container-low border border-transparent dark:border-dark-outline-variant aspect-[3/4] overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect?.(id)}
          aria-label={`View details for ${name}`}
          className="block w-full h-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
        >
          <img
            src={image}
            alt={alt || name}
            className="w-full h-full object-cover transition-transform duration-surface-enter ease-surface-enter group-hover:scale-105"
          />
        </button>

        {onQuickAdd && (
          <div
            className={`absolute bottom-sm left-sm right-sm transition-opacity duration-state-change ${
              isOverlayPinned
                ? 'opacity-100'
                : 'opacity-100 md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100'
            }`}
          >
            {isSelectingSize ? (
              <div
                role="group"
                aria-label={`Select size for ${name}`}
                className="bg-light-surface dark:bg-dark-surface border border-light-outline-variant dark:border-dark-outline-variant p-xs shadow-sm"
              >
                <div className="flex items-center justify-between px-xs pb-xs">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Select Size
                  </span>
                  <button
                    type="button"
                    onClick={handleCloseSizePicker}
                    aria-label={`Cancel size selection for ${name}`}
                    className="inline-flex items-center justify-center w-5 h-5 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-xs">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={(e) => handlePickSize(e, size)}
                      className="py-xs px-xs font-mono text-[11px] uppercase tracking-wider border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface hover:bg-light-primary hover:text-light-on-primary hover:border-light-primary dark:hover:bg-dark-primary dark:hover:text-dark-on-primary dark:hover:border-dark-primary transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleOpenSizePicker}
                aria-label={
                  addedSize ? `${name} size ${addedSize} added to bag` : `Quick add ${name}`
                }
                className="w-full inline-flex items-center justify-center gap-xs bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary py-xs sm:py-sm px-sm sm:px-md font-label text-[10px] sm:text-label-md uppercase tracking-wider transition-opacity duration-state-change hover:bg-light-primary-container dark:hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              >
                {addedSize ? (
                  <>
                    <span>Added ({addedSize})</span>
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      check
                    </span>
                  </>
                ) : (
                  <span>+ Quick Add</span>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-col gap-xs pt-xs">
        <button
          type="button"
          onClick={() => onSelect?.(id)}
          className="text-left font-title text-title-md text-light-on-surface dark:text-dark-on-surface leading-snug hover:underline underline-offset-4"
        >
          {name}
        </button>
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
          {price}
        </span>
      </div>
    </div>
  );
}
