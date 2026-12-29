import React, { useState, useEffect } from 'react';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND_INFO } from '../data/brand';
import { CategorySlug, PageView } from '../types/store';

interface NavItem {
  label: string;
  page: PageView;
  category?: CategorySlug;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Home', page: 'home' },
  { label: 'Shop', page: 'shop', category: 'all' },
  { label: 'Men', page: 'shop', category: 'men' },
  { label: 'Women', page: 'shop', category: 'women' },
  { label: 'Kids', page: 'shop', category: 'kids' },
  { label: 'Collections', page: 'collections' },
  { label: 'New Arrivals', page: 'shop', category: 'new-arrivals' },
  { label: 'Offers', page: 'shop', category: 'offers' },
  { label: 'Contact Us', page: 'contact' },
];

export const Header: React.FC = () => {
  const {
    currentPage,
    activeCategory,
    navigateTo,
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAccountOpen,
  } = useStore();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isActive = (item: NavItem) => {
    if (item.page === 'shop') {
      return currentPage === 'shop' && activeCategory === (item.category || 'all');
    }
    return currentPage === item.page;
  };

  const handleNavClick = (item: NavItem) => {
    setMobileMenuOpen(false);
    navigateTo(item.page, { category: item.category, search: '' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
          scrolled
            ? 'border-b border-[#E5DED3] bg-[#FAF9F6]/96 backdrop-blur-md'
            : 'border-b border-[#E5DED3]/70 bg-[#FAF9F6]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-10">
          {/* Left: Mobile Menu + Brand Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-10 w-10 items-center justify-center text-[#111110] hover:bg-[#EDE6DA]/70 transition-colors xl:hidden cursor-pointer"
            >
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="font-serif text-[22px] sm:text-[26px] font-semibold tracking-[0.2em] text-[#111110] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {BRAND_INFO.name}
            </button>
          </div>

          {/* Center: Desktop Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-6 2xl:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleNavClick(item)}
                  className={`relative py-1 text-[13px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'font-semibold text-[#111110]'
                      : 'font-medium text-[#52493F] hover:text-[#111110]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#111110]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Utility Icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-10 w-10 items-center justify-center text-[#111110] transition-colors hover:bg-[#EDE6DA]/70 cursor-pointer"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative flex h-10 w-10 items-center justify-center text-[#111110] transition-colors hover:bg-[#EDE6DA]/70 cursor-pointer"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#111110] px-1 text-[10px] font-medium text-[#FAF9F6] tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="relative flex h-10 w-10 items-center justify-center text-[#111110] transition-colors hover:bg-[#EDE6DA]/70 cursor-pointer"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#111110] px-1 text-[10px] font-medium text-[#FAF9F6] tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label="Account and orders"
              className="flex h-10 w-10 items-center justify-center text-[#111110] transition-colors hover:bg-[#EDE6DA]/70 cursor-pointer"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex xl:hidden">
          <div
            className="fixed inset-0 bg-[#111110]/45 animate-fade-in"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-xs flex-col bg-[#FAF9F6] shadow-2xl animate-fade-in">
            <div className="flex h-16 items-center justify-between border-b border-[#E5DED3] px-5">
              <span className="font-serif text-xl font-semibold tracking-[0.2em] text-[#111110]">
                {BRAND_INFO.name}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center text-[#111110] cursor-pointer"
              >
                <X className="h-5 w-5" strokeWidth={1.6} />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const active = isActive(item);
                  return (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item)}
                        className={`flex w-full items-center justify-between py-3 text-left text-[15px] border-b border-[#E5DED3]/60 transition-colors cursor-pointer ${
                          active ? 'font-semibold text-[#111110]' : 'font-normal text-[#4A4239] hover:text-[#111110]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {item.label === 'Offers' && (
                          <span className="text-xs font-medium text-[#8C775E]">Up to 50%</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 space-y-3 border-t border-[#E5DED3] pt-6 text-sm text-[#52493F]">
                <p className="text-xs font-medium uppercase tracking-wider text-[#8A7E70]">
                  Client Concierge
                </p>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="block font-medium text-[#111110] tabular-nums hover:underline"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-medium text-[#111110] underline underline-offset-4"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </nav>
          </aside>
        </div>
      )}
    </>
  );
};
