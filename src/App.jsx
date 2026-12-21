import { useCallback, useEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CoreCollection from './components/CoreCollection';
import EditorialSplit from './components/EditorialSplit';
import SeasonalReleases from './components/SeasonalReleases';
import NoGiKitsSection from './components/NoGiKitsSection';
import CompetitorSelection from './components/CompetitorSelection';
import RankedSeries from './components/RankedSeries';
import FaqSection from './components/FaqSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';
import AllProductsPage from './components/AllProductsPage';
import ProductDetailPage from './components/ProductDetailPage';
import BagDrawer from './components/BagDrawer';
import WulfLoader from './components/WulfLoader';
import { getProductById, getRelatedProducts } from './data/products';

const parsePrice = (price) => Number(String(price).replace(/[^0-9.]/g, '')) || 0;

export default function App() {
  const [bagItems, setBagItems] = useState(() => {
    if (typeof window === 'undefined') return [];
    try {
      const saved = window.localStorage.getItem('wulf-bag');
      const parsed = saved ? JSON.parse(saved) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [allProductsFilter, setAllProductsFilter] = useState('all');
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [isOpeningProduct, setIsOpeningProduct] = useState(false);
  const [loaderLabel, setLoaderLabel] = useState('Loading product details...');
  const [productLoaderKey, setProductLoaderKey] = useState(0);
  const switchTimerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    const saved = window.localStorage.getItem('wulf-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    window.localStorage.setItem('wulf-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  useEffect(() => {
    try {
      window.localStorage.setItem('wulf-bag', JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleAddToBag = useCallback((product, { size = 'M', quantity = 1 } = {}) => {
    if (!product) return;
    setBagItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.id === product.id && item.size === size,
      );
      if (existingIndex >= 0) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: Math.min(99, item.quantity + quantity) }
            : item,
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          priceNumber: parsePrice(product.price),
          image: product.image,
          alt: product.alt,
          size,
          quantity: Math.min(99, quantity),
        },
      ];
    });
    setIsBagOpen(true);
  }, []);

  const handleQuickAdd = useCallback(
    (productId, size) => {
      const product = getProductById(productId);
      if (!product) return;
      handleAddToBag(product, { size, quantity: 1 });
    },
    [handleAddToBag],
  );

  const handleUpdateBagQuantity = useCallback((id, size, delta) => {
    setBagItems((prev) =>
      prev.flatMap((item) => {
        if (item.id !== id || item.size !== size) return [item];
        const nextQty = item.quantity + delta;
        return nextQty > 0 ? [{ ...item, quantity: Math.min(99, nextQty) }] : [];
      }),
    );
  }, []);

  const handleRemoveBagItem = useCallback((id, size) => {
    setBagItems((prev) =>
      prev.filter((item) => !(item.id === id && item.size === size)),
    );
  }, []);

  const handleClearBag = useCallback(() => {
    setBagItems([]);
  }, []);

  const clearProductTimers = useCallback(() => {
    if (switchTimerRef.current) {
      clearTimeout(switchTimerRef.current);
      switchTimerRef.current = null;
    }
    if (hideTimerRef.current) {
      clearTimeout(hideTimerRef.current);
      hideTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearProductTimers, [clearProductTimers]);

  const runPageTransition = useCallback(
    (onSwitch, label = 'Loading...') => {
      clearProductTimers();
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
      const revealDelay = prefersReducedMotion ? 150 : 750;

      setLoaderLabel(label);
      setProductLoaderKey((prev) => prev + 1);
      setIsOpeningProduct(true);

      switchTimerRef.current = setTimeout(() => {
        onSwitch();
        window.scrollTo({ top: 0, behavior: 'auto' });

        hideTimerRef.current = setTimeout(() => {
          setIsOpeningProduct(false);
        }, 120);
      }, revealDelay);
    },
    [clearProductTimers],
  );

  const handleSelectProduct = useCallback(
    (productId) => {
      runPageTransition(() => {
        setSelectedProductId(productId);
      }, 'Loading product details...');
    },
    [runPageTransition],
  );

  const handleOpenAllProducts = useCallback(
    (filter = 'all') => {
      runPageTransition(() => {
        setSelectedProductId(null);
        setAllProductsFilter(filter);
        setActivePage('all-products');
      }, 'Loading catalog...');
    },
    [runPageTransition],
  );

  const handleBackFromProduct = useCallback(() => {
    clearProductTimers();
    setIsOpeningProduct(false);
    setSelectedProductId(null);
  }, [clearProductTimers]);

  const handleBackToHome = useCallback(() => {
    clearProductTimers();
    setIsOpeningProduct(false);
    setSelectedProductId(null);
    setActivePage('home');
  }, [clearProductTimers]);

  const handleSubscribe = useCallback(() => {}, []);

  const selectedProduct = selectedProductId ? getProductById(selectedProductId) : null;
  const relatedProducts = selectedProduct ? getRelatedProducts(selectedProduct, 4) : [];

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased flex flex-col transition-colors duration-state-change">
      <Header
        bagCount={bagCount}
        onActionNotice={() => {}}
        onOpenBag={() => setIsBagOpen(true)}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onNavigateHome={handleBackToHome}
      />

      <main id="top" className="flex-1">
        {selectedProduct ? (
          <ProductDetailPage
            key={selectedProduct.id}
            product={selectedProduct}
            relatedProducts={relatedProducts}
            onBack={handleBackFromProduct}
            onAddToBag={handleAddToBag}
            onQuickAdd={handleQuickAdd}
            onSelectProduct={handleSelectProduct}
          />
        ) : activePage === 'all-products' ? (
          <AllProductsPage
            key={allProductsFilter}
            initialFilter={allProductsFilter}
            onBack={handleBackToHome}
            onQuickAdd={handleQuickAdd}
            onSelectProduct={handleSelectProduct}
          />
        ) : (
          <>
            <Hero onShopNow={() => handleOpenAllProducts('all')} />
            <CoreCollection
              onQuickAdd={handleQuickAdd}
              onSelectProduct={handleSelectProduct}
              onShopAll={() => handleOpenAllProducts('all')}
            />
            <EditorialSplit
              onShopNewArrivals={() => handleOpenAllProducts('new')}
              onShopSale={() => handleOpenAllProducts('sale')}
            />
            <SeasonalReleases onShopNow={() => handleOpenAllProducts('all')} />
            <NoGiKitsSection
              onQuickAdd={handleQuickAdd}
              onSelectProduct={handleSelectProduct}
            />
            <CompetitorSelection />
            <RankedSeries
              onQuickAdd={handleQuickAdd}
              onSelectProduct={handleSelectProduct}
            />
            <FaqSection />
            <NewsletterSection onSubscribe={handleSubscribe} />
          </>
        )}
      </main>

      <Footer />

      {isBagOpen && (
        <BagDrawer
          items={bagItems}
          bagCount={bagCount}
          onClose={() => setIsBagOpen(false)}
          onUpdateQuantity={handleUpdateBagQuantity}
          onRemoveItem={handleRemoveBagItem}
          onClearBag={handleClearBag}
          onSelectProduct={handleSelectProduct}
        />
      )}

      <WulfLoader
        fullscreen
        isLoading
        visible={isOpeningProduct}
        animationKey={productLoaderKey}
        label={loaderLabel}
      />
    </div>
  );
}
