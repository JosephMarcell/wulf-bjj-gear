import { useEffect, useState } from 'react';

const formatCurrency = (amount) => `$${amount.toFixed(0)}`;

export default function BagDrawer({
  items,
  bagCount,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onSelectProduct,
}) {
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const subtotal = items.reduce(
    (sum, item) => sum + item.priceNumber * item.quantity,
    0,
  );

  const handleProductClick = (productId) => {
    onClose();
    onSelectProduct?.(productId);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/50 backdrop-blur-[1px] transition-opacity duration-state-change"
      />

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        className="relative z-10 w-full max-w-md h-full bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface border-l border-light-outline-variant dark:border-dark-outline-variant flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-lg py-md border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex items-baseline gap-sm">
            <h2 className="font-headline text-title-lg uppercase tracking-wide">
              Shopping Bag
            </h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
              ({bagCount})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex items-center justify-center w-9 h-9 text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-lg py-md">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-md py-2xl">
              <span
                className="material-symbols-outlined text-display-md-mobile text-light-on-surface-variant dark:text-dark-on-surface-variant"
                aria-hidden="true"
              >
                shopping_bag
              </span>
              <div className="flex flex-col gap-xs">
                <p className="font-title text-title-md uppercase tracking-wide">
                  Your bag is empty
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Select a size from any card or product page to add gear.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="mt-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-xl py-sm font-label text-label-lg uppercase tracking-wider hover:bg-light-primary-container dark:hover:opacity-85 transition-opacity duration-state-change"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {items.map((item) => (
                <li
                  key={`${item.id}-${item.size}`}
                  className="py-md first:pt-0 flex gap-md"
                >
                  <button
                    type="button"
                    onClick={() => handleProductClick(item.id)}
                    aria-label={`View ${item.name}`}
                    className="w-20 aspect-[3/4] shrink-0 bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden"
                  >
                    <img
                      src={item.image}
                      alt={item.alt || item.name}
                      className="w-full h-full object-cover"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between gap-sm">
                    <div className="flex items-start justify-between gap-sm">
                      <div className="min-w-0">
                        <button
                          type="button"
                          onClick={() => handleProductClick(item.id)}
                          className="text-left font-title text-title-md leading-snug hover:underline underline-offset-4 line-clamp-2"
                        >
                          {item.name}
                        </button>
                        <p className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase mt-xs">
                          Size: {item.size}
                        </p>
                      </div>
                      <span className="font-mono text-mono-sm tabular-nums shrink-0">
                        {formatCurrency(item.priceNumber * item.quantity)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-sm">
                      <div className="inline-flex items-center border border-light-outline-variant dark:border-dark-outline-variant h-8">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.size, -1)}
                          aria-label={`Decrease quantity for ${item.name} size ${item.size}`}
                          className="w-8 h-full inline-flex items-center justify-center hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors duration-state-change"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            remove
                          </span>
                        </button>
                        <span className="w-8 text-center font-mono text-mono-sm tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, item.size, 1)}
                          aria-label={`Increase quantity for ${item.name} size ${item.size}`}
                          className="w-8 h-full inline-flex items-center justify-center hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low transition-colors duration-state-change"
                        >
                          <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                            add
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id, item.size)}
                        className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-error dark:hover:text-dark-error transition-colors duration-state-change"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-light-outline-variant dark:border-dark-outline-variant px-lg py-md bg-light-surface-container-low dark:bg-dark-surface-container-low flex flex-col gap-sm">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg uppercase tracking-wider">
                Subtotal
              </span>
              <span className="font-mono text-title-md tabular-nums font-bold">
                {formatCurrency(subtotal)}
              </span>
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Shipping &amp; taxes calculated at checkout.
            </p>

            {checkoutNotice && (
              <p
                role="status"
                className="border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface px-sm py-xs font-mono text-mono-sm text-light-on-surface dark:text-dark-on-surface"
              >
                Demo checkout ready — {bagCount} item{bagCount === 1 ? '' : 's'} ({formatCurrency(subtotal)}).
              </p>
            )}

            <button
              type="button"
              onClick={() => setCheckoutNotice(true)}
              className="w-full h-12 bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-label-lg font-bold uppercase tracking-wider hover:bg-light-primary-container dark:hover:opacity-85 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              Checkout — {formatCurrency(subtotal)}
            </button>

            <button
              type="button"
              onClick={onClearBag}
              className="self-center font-label text-label-md uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              Clear Bag
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
