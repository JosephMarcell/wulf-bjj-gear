import { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import ProductSpecs from './ProductSpecs';
import QuantitySelector from './QuantitySelector';
import SizeSelector from './SizeSelector';

export default function ProductDetailPage({
  product,
  relatedProducts = [],
  onBack,
  onAddToBag,
  onQuickAdd,
  onSelectProduct,
}) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[2] || product.sizes?.[0] || 'M');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!addedFeedback) return undefined;
    const timer = window.setTimeout(() => setAddedFeedback(false), 1800);
    return () => window.clearTimeout(timer);
  }, [addedFeedback]);

  const handleAddClick = () => {
    onAddToBag(product, { size: selectedSize, quantity });
    setAddedFeedback(true);
  };

  return (
    <div className="bg-light-surface dark:bg-dark-surface">
      {/* Top Breadcrumb & Back Bar */}
      <div className="border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-lg md:px-xl py-md flex flex-wrap items-center justify-between gap-md">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-xs font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface hover:opacity-65 transition-opacity duration-state-change focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Back to Collection</span>
          </button>

          <nav
            aria-label="Breadcrumb"
            className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-wider flex items-center gap-xs"
          >
            <button
              type="button"
              onClick={onBack}
              className="hover:text-light-on-surface dark:hover:text-dark-on-surface transition-colors duration-state-change"
            >
              WULF
            </button>
            <span aria-hidden="true">/</span>
            <span>{product.collectionLabel}</span>
            <span aria-hidden="true">/</span>
            <span className="text-light-on-surface dark:text-dark-on-surface truncate max-w-[180px] sm:max-w-none">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Detail Split */}
      <section className="max-w-7xl mx-auto px-lg md:px-xl py-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl lg:gap-2xl items-start">
          {/* Left: Product Visual */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[3/4] bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
              <img
                src={product.image}
                alt={product.alt || product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Product Info, Selectors & Specs */}
          <div className="lg:col-span-6 flex flex-col gap-lg">
            <div className="flex flex-col gap-xs border-b border-light-outline-variant dark:border-dark-outline-variant pb-lg">
              <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
                {product.collectionLabel}
              </span>
              <h1 className="font-headline text-headline-lg md:text-display-md-mobile text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
                {product.name}
              </h1>
              <span className="font-mono text-title-lg text-light-on-surface dark:text-dark-on-surface tabular-nums pt-xs">
                {product.price}
              </span>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            {product.sizes && product.sizes.length > 0 && (
              <SizeSelector
                sizes={product.sizes}
                selectedSize={selectedSize}
                onSelectSize={setSelectedSize}
              />
            )}

            {/* Quantity + Primary CTA */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-sm pt-xs">
              <QuantitySelector quantity={quantity} onChange={setQuantity} />
              <button
                type="button"
                onClick={handleAddClick}
                className="flex-1 h-12 inline-flex items-center justify-center gap-sm bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-xl rounded-none uppercase tracking-wider transition-all duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
              >
                <span className="font-label text-label-lg font-bold">
                  {addedFeedback
                    ? `Added (${selectedSize}) × ${quantity}`
                    : `Add to Bag — ${product.price}`}
                </span>
                <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                  {addedFeedback ? 'check' : 'shopping_bag'}
                </span>
              </button>
            </div>

            <ProductSpecs specs={product.specs} />
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="max-w-7xl mx-auto px-lg md:px-xl py-2xl border-t border-light-outline-variant dark:border-dark-outline-variant">
          <div className="flex flex-col gap-xs mb-xl">
            <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
              More From WULF
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
              Complete Your Kit.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-md items-stretch">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                id={item.id}
                name={item.name}
                price={item.price}
                image={item.image}
                alt={item.alt}
                sizes={item.sizes}
                onSelect={onSelectProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
