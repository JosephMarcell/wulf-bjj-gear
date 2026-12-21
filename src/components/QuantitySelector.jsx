export default function QuantitySelector({
  quantity,
  onChange,
  min = 1,
  max = 10,
}) {
  const handleDecrement = () => {
    if (quantity > min) onChange(quantity - 1);
  };

  const handleIncrement = () => {
    if (quantity < max) onChange(quantity + 1);
  };

  return (
    <div className="inline-flex items-center border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface h-12">
      <button
        type="button"
        onClick={handleDecrement}
        disabled={quantity <= min}
        aria-label="Decrease quantity"
        className="w-11 h-full inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change"
      >
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          remove
        </span>
      </button>
      <span
        className="w-12 text-center font-mono text-mono-sm tabular-nums text-light-on-surface dark:text-dark-on-surface"
        aria-live="polite"
      >
        {quantity}
      </span>
      <button
        type="button"
        onClick={handleIncrement}
        disabled={quantity >= max}
        aria-label="Increase quantity"
        className="w-11 h-full inline-flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low disabled:opacity-40 disabled:pointer-events-none transition-colors duration-state-change"
      >
        <span className="material-symbols-outlined text-body-md" aria-hidden="true">
          add
        </span>
      </button>
    </div>
  );
}
