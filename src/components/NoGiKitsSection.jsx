import { NO_GI_KITS } from '../data/products';
import ProductCard from './ProductCard';

/**
 * Showcase section for two-piece Limited Edition No-Gi Kits (rashguard + shorts).
 */
export default function NoGiKitsSection({ onQuickAdd, onSelectProduct }) {
  return (
    <section
      id="nogi-kits"
      className="max-w-7xl mx-auto px-lg md:px-xl py-2xl border-t border-light-outline-variant dark:border-dark-outline-variant"
    >
      <div className="flex flex-col items-center text-center gap-xs mb-xl">
        <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
          Limited Edition · No-Gi Kits
        </span>
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
          Full No-Gi Kits. Rashguard &amp; Shorts.
        </h2>
      </div>

      <div className="flex flex-wrap justify-center gap-md items-stretch">
        {NO_GI_KITS.map((product) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
            alt={product.alt}
            sizes={product.sizes}
            onSelect={onSelectProduct}
            onQuickAdd={onQuickAdd}
            className="w-[calc(50%-8px)] sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]"
          />
        ))}
      </div>
    </section>
  );
}
