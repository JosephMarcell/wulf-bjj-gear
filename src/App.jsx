import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CoreCollection from './components/CoreCollection';
import EditorialSplit from './components/EditorialSplit';
import SeasonalReleases from './components/SeasonalReleases';
import CompetitorSelection from './components/CompetitorSelection';
import RankedSeries from './components/RankedSeries';
import FaqSection from './components/FaqSection';
import NewsletterSection from './components/NewsletterSection';
import Footer from './components/Footer';

export default function App() {
  const [bagCount, setBagCount] = useState(0);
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

  const handleToggleTheme = useCallback(() => {
    setIsDark((prev) => !prev);
  }, []);

  const handleQuickAdd = useCallback(() => {
    setBagCount((prev) => prev + 1);
  }, []);

  const handleSubscribe = useCallback(() => {}, []);

  return (
    <div className="min-h-screen bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface font-body antialiased flex flex-col transition-colors duration-state-change">
      <Header
        bagCount={bagCount}
        onActionNotice={() => {}}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
      />

      <main id="top" className="flex-1">
        <Hero />
        <CoreCollection onQuickAdd={handleQuickAdd} />
        <EditorialSplit />
        <SeasonalReleases />
        <CompetitorSelection />
        <RankedSeries onQuickAdd={handleQuickAdd} />
        <FaqSection />
        <NewsletterSection onSubscribe={handleSubscribe} />
      </main>

      <Footer />
    </div>
  );
}
