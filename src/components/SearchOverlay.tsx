import React, { useMemo, useRef, useEffect } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';

const SUGGESTED_TERMS = ['Hoodie', 'Coat', 'Jeans', 'Tee', 'Leather', 'Kids', 'Cashmere'];

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, searchQuery, setSearchQuery, openProduct, navigateTo } = useStore();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      window.setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    navigateTo('shop', { category: 'all', search: searchQuery });
  };

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search store">
      <div
        className="fixed inset-0 bg-[#111110]/45 animate-fade-in"
        onClick={() => setIsSearchOpen(false)}
      />

      <div className="relative z-10 border-b border-[#E5DED3] bg-[#FAF9F6] shadow-xl animate-slide-up">
        <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10">
          <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[#111110] pb-3">
            <Search className="h-5 w-5 text-[#111110] shrink-0" strokeWidth={1.6} />
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search coats, hoodies, denim, organic tees..."
              className="flex-1 bg-transparent font-serif text-xl text-[#111110] placeholder:text-[#8A7E70] focus:outline-none sm:text-2xl"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-[#6E6255] hover:text-[#111110] cursor-pointer"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="flex h-9 w-9 items-center justify-center text-[#111110] hover:bg-[#EDE6DA] cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </form>

          {/* Suggested Keywords */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#8A7E70]">Popular:</span>
            {SUGGESTED_TERMS.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => setSearchQuery(term)}
                className="border border-[#E5DED3] bg-[#FFFFFF] px-3 py-1 text-[#4A4239] hover:border-[#111110] hover:text-[#111110] cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>

          {/* Instant Results */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs text-[#6E6255]">
              <span>{searchQuery.trim() ? `${matches.length} results` : 'Trending Now'}</span>
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center gap-1 font-medium text-[#111110] hover:underline cursor-pointer"
              >
                View all in Shop
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            {matches.length === 0 ? (
              <p className="py-10 text-center text-sm text-[#6E6255]">
                No items matched “{searchQuery}”. Try another keyword.
              </p>
            ) : (
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
                {matches.map((product) => (
                  <button
                    key={product.id}
                    type="button"
                    onClick={() => openProduct(product.id)}
                    className="group text-left cursor-pointer"
                  >
                    <div className="aspect-[3/4] w-full overflow-hidden bg-[#F4EFE7]">
                      <EditorialImage image={product.primaryImage} alt={product.name} className="h-full w-full" />
                    </div>
                    <p className="mt-2 truncate text-xs font-medium text-[#111110] group-hover:underline">
                      {product.name}
                    </p>
                    <p className="text-xs text-[#6E6255] tabular-nums">{formatPrice(product.price)}</p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
