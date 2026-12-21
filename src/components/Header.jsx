import { useState } from 'react';
import { NAV_LINKS } from '../data/navigation';
import WulfWordmark from './WulfWordmark';

export default function Header({
  bagCount,
  onActionNotice,
  onOpenBag,
  isDark,
  onToggleTheme,
  onNavigateHome,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    onActionNotice(`Searching: ${searchQuery.trim()}`);
  };

  return (
    <header className="w-full bg-light-surface dark:bg-dark-surface border-b border-light-outline-variant dark:border-dark-outline-variant sticky top-0 z-30 transition-colors duration-state-change">
      {/* Top Black Utility & Announcement Bar */}
      <div className="w-full bg-light-primary dark:bg-dark-surface-container-lowest text-light-on-primary dark:text-dark-on-surface border-b border-transparent dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-md md:px-xl py-xs flex items-center justify-between gap-sm md:gap-md">
          <div className="hidden lg:block w-48" aria-hidden="true" />
          <p className="font-label text-[10px] sm:text-label-md uppercase tracking-wider text-light-on-primary dark:text-dark-on-surface text-left sm:text-center flex-1 truncate">
            Create an account and get 500 Pack Points
          </p>
          <div className="flex items-center justify-end gap-sm md:gap-md shrink-0">
            <button
              type="button"
              onClick={() => onActionNotice('Currency: IDR RP')}
              className="inline-flex items-center gap-xs sm:gap-sm px-xs sm:px-sm py-xs border border-light-outline dark:border-dark-outline text-light-on-primary dark:text-dark-on-surface font-label text-[10px] sm:text-label-md uppercase tracking-wider hover:opacity-80 transition-opacity duration-state-change"
            >
              <span>IDR RP</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
            <button
              type="button"
              onClick={() => onActionNotice('Region: Indonesia')}
              className="hidden sm:inline-flex items-center gap-xs font-label text-label-md text-light-on-primary dark:text-dark-on-surface hover:opacity-80 transition-opacity duration-state-change"
            >
              <span>Region: Indonesia</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                expand_more
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Single-Row Header: Left Nav | Center WULF Lockup | Right Search & Actions */}
      <div className="max-w-7xl mx-auto px-md md:px-xl py-xs sm:py-sm">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-md">
          {/* Left: Primary Category Navigation */}
          <nav className="hidden lg:flex items-center justify-start gap-md xl:gap-lg" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => onNavigateHome?.()}
                className="font-label text-label-lg uppercase text-light-on-surface dark:text-dark-on-surface hover:opacity-65 transition-opacity duration-state-change whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center justify-start">
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="inline-flex items-center justify-center w-10 h-10 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface rounded-none transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>

          {/* Center: Horizontal Brand Logo Lockup */}
          <div className="flex items-center justify-center">
            <a
              href="#top"
              onClick={() => onNavigateHome?.()}
              className="inline-flex items-center justify-center gap-0 text-light-on-surface dark:text-dark-on-surface hover:opacity-75 transition-opacity duration-state-change"
              aria-label="WULF BJJ GEAR"
            >
              <svg viewBox="0 0 32 32" className="w-10 h-10 sm:w-12 sm:h-12 md:w-16 md:h-16 fill-current shrink-0" aria-hidden="true">
                <path
                  fillRule="evenodd"
                  d="M30.0,17.52L23.5,14.11L25.93,13.69L20.42,11.49L20.79,6.81L15.56,10.69L9.25,12.56L7.89,14.67L2.0,16.96L3.31,19.2L5.88,21.07L12.1,21.45L15.74,25.19L25.28,17.89L30.0,17.85Z M14.06,12.84L12.14,15.51L9.57,14.95L13.97,12.8Z M15.93,6.81L11.68,11.12L15.14,10.09L15.88,9.53Z"
                />
              </svg>
              <WulfWordmark className="h-4 sm:h-5 md:h-6 w-auto fill-current shrink-0" />
            </a>
          </div>

          {/* Right: Team Link, Search Bar, Theme Toggle, Account & Shopping Bag */}
          <div className="flex items-center justify-end gap-xs sm:gap-sm md:gap-md">
            <a
              href="#competitor-selection"
              className="hidden xl:inline-flex items-center font-label text-label-lg uppercase text-light-on-surface dark:text-dark-on-surface hover:opacity-65 transition-opacity duration-state-change whitespace-nowrap"
            >
              Wulf Team
            </a>
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex items-center gap-xs px-sm py-xs border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface-container-low rounded-none w-40 lg:w-44"
            >
              <span className="material-symbols-outlined text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" aria-hidden="true">
                search
              </span>
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search gear"
                placeholder="SEARCH"
                className="w-full bg-transparent border-0 p-0 font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-0"
              />
            </form>
            <button
              type="button"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center w-10 h-10 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface rounded-none transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {isDark ? 'light_mode' : 'dark_mode'}
              </span>
            </button>
            <button
              type="button"
              aria-label="Account"
              onClick={() => onActionNotice('Account portal coming soon')}
              className="hidden md:inline-flex items-center justify-center w-10 h-10 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface rounded-none transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                person
              </span>
            </button>
            <button
              type="button"
              aria-label={`Shopping bag (${bagCount} item${bagCount === 1 ? '' : 's'})`}
              onClick={() => onOpenBag?.()}
              className="hidden md:inline-flex relative items-center justify-center w-10 h-10 bg-light-surface dark:bg-dark-surface text-light-on-surface dark:text-dark-on-surface rounded-none transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              <span className="absolute top-1.5 right-1 inline-flex items-center justify-center min-w-[16px] h-4 px-1 bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-mono text-[10px] leading-none rounded-full tabular-nums">
                {bagCount}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <nav
          className="lg:hidden border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface px-md sm:px-lg py-md flex flex-col gap-sm"
          aria-label="Mobile navigation"
        >
          <form
            onSubmit={(e) => {
              handleSearchSubmit(e);
              setMobileMenuOpen(false);
            }}
            className="md:hidden flex items-center gap-xs px-sm py-sm mb-xs border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container-low rounded-none"
          >
            <span className="material-symbols-outlined text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant" aria-hidden="true">
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search gear"
              placeholder="SEARCH"
              className="w-full bg-transparent border-0 p-0 font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant dark:placeholder:text-dark-on-surface-variant focus:outline-none focus:ring-0"
            />
          </form>
          {NAV_LINKS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigateHome?.();
              }}
              className="font-label text-label-lg uppercase text-light-on-surface dark:text-dark-on-surface py-xs hover:opacity-65 transition-opacity duration-state-change"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#competitor-selection"
            onClick={() => {
              setMobileMenuOpen(false);
              onNavigateHome?.();
            }}
            className="font-label text-label-lg uppercase text-light-on-surface dark:text-dark-on-surface py-xs hover:opacity-65 transition-opacity duration-state-change"
          >
            Wulf Team
          </a>
          <div className="md:hidden border-t border-light-outline-variant dark:border-dark-outline-variant pt-sm mt-xs flex items-center justify-between gap-md">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onActionNotice('Account portal coming soon');
              }}
              className="inline-flex items-center gap-xs font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface py-xs"
            >
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                person
              </span>
              <span>Account</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBag?.();
              }}
              className="inline-flex items-center gap-xs font-label text-label-md uppercase tracking-wider text-light-on-surface dark:text-dark-on-surface py-xs"
            >
              <span>Bag ({bagCount})</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
