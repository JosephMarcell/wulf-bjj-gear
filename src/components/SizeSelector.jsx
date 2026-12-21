export default function SizeSelector({
  sizes,
  selectedSize,
  onSelectSize,
  label = 'Select Size',
}) {
  return (
    <div className="flex flex-col gap-sm">
      <div className="flex items-center justify-between">
        <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
          {label}
        </span>
        <span className="font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface">
          {selectedSize}
        </span>
      </div>
      <div className="grid grid-cols-6 gap-xs" role="radiogroup" aria-label={label}>
        {sizes.map((size) => {
          const isSelected = size === selectedSize;
          return (
            <button
              key={size}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => onSelectSize(size)}
              className={`py-sm font-mono text-mono-sm uppercase tracking-wider border rounded-none transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary ${
                isSelected
                  ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary font-bold'
                  : 'bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-light-outline-variant dark:border-dark-outline-variant hover:border-light-primary dark:hover:border-dark-primary'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
}
