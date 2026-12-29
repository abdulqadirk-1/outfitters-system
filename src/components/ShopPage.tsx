import React, { useMemo, useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CategorySlug, SortOption } from '../types/store';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

const FILTER_TABS: Array<{ slug: CategorySlug; label: string }> = [
  { slug: 'all', label: 'All' },
  { slug: 'new-arrivals', label: 'New Arrivals' },
  { slug: 'offers', label: 'Offers' },
  { slug: 'men', label: 'Men' },
  { slug: 'women', label: 'Women' },
  { slug: 'kids', label: 'Kids' },
  { slug: 'hoodies', label: 'Hoodies' },
  { slug: 't-shirts', label: 'T-Shirts' },
  { slug: 'jeans', label: 'Jeans' },
  { slug: 'jackets', label: 'Jackets' },
  { slug: 'accessories', label: 'Accessories' },
];

const CATEGORY_TITLES: Record<CategorySlug, { title: string; subtitle: string }> = {
  all: { title: 'All Clothing', subtitle: 'Timeless silhouettes across menswear, womenswear, kids, and leather accessories.' },
  'new-arrivals': { title: 'New Arrivals', subtitle: 'Our latest seasonal designs crafted in neutral tones and refined natural fabrics.' },
  offers: { title: 'Seasonal Offers', subtitle: 'Archived essentials and outerwear at up to 50% off for a limited time.' },
  men: { title: 'Men', subtitle: 'Tailored bombers, structured overshirts, heavyweight fleece, and raw denim.' },
  women: { title: 'Women', subtitle: 'Architectural wool coats, gabardine trenches, fine knits, and pebbled leather.' },
  kids: { title: 'Kids', subtitle: 'Breathable organic cotton knits and corduroy layers made for everyday comfort.' },
  hoodies: { title: 'Hoodies & Knitwear', subtitle: 'Dense 460 GSM brushed cotton fleece and textured seasonal knits.' },
  't-shirts': { title: 'T-Shirts & Tops', subtitle: 'GOTS-certified organic crew tees and fine-gauge ribbed layers.' },
  jeans: { title: 'Jeans & Denim', subtitle: 'Selvedge raw indigo and carbon-washed wide-leg denim built to last.' },
  jackets: { title: 'Jackets & Coats', subtitle: 'Signature wool coats, belted trenches, bombers, and structured overshirts.' },
  accessories: { title: 'Accessories', subtitle: 'Full-grain leather carryalls, cashmere scarves, and bio-acetate eyewear.' },
};

export const ShopPage: React.FC = () => {
  const { activeCategory, openCategory, searchQuery, setSearchQuery } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const meta = CATEGORY_TITLES[activeCategory];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      // Category matching
      let matchesCat = true;
      switch (activeCategory) {
        case 'all':
          matchesCat = true;
          break;
        case 'new-arrivals':
          matchesCat = product.isNewArrival;
          break;
        case 'offers':
          matchesCat = Boolean(product.isOffer || product.originalPrice - product.price >= product.originalPrice * 0.28);
          break;
        case 'men':
          matchesCat = product.audience === 'men';
          break;
        case 'women':
          matchesCat = product.audience === 'women';
          break;
        case 'kids':
          matchesCat = product.audience === 'kids';
          break;
        default:
          matchesCat = product.type === activeCategory;
          break;
      }

      if (!matchesCat) return false;
      if (!q) return true;

      return (
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.fabric.toLowerCase().includes(q) ||
        product.type.toLowerCase().includes(q)
      );
    });

    const sorted = [...list];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'discount-desc':
        sorted.sort(
          (a, b) =>
            (b.originalPrice - b.price) / b.originalPrice -
            (a.originalPrice - a.price) / a.originalPrice
        );
        break;
      case 'newest':
        sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
        break;
      default:
        sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
        break;
    }
    return sorted;
  }, [activeCategory, searchQuery, sortBy]);

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-16">
      {/* Page Heading */}
      <div className="border-b border-[#E5DED3] pb-8">
        <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6E6255]">
          OUTFITTERS Catalog
        </p>
        <div className="mt-2 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h1 className="font-serif text-4xl font-medium text-[#111110] sm:text-5xl">
              {meta.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[#52493F] sm:text-[15px]">
              {meta.subtitle}
            </p>
          </div>
          <p className="text-xs text-[#6E6255] tabular-nums shrink-0">
            Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>

      {/* Category Filter Ribbon & Controls */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar lg:pb-0">
          {FILTER_TABS.map((tab) => {
            const active = activeCategory === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => openCategory(tab.slug)}
                className={`h-9 shrink-0 whitespace-nowrap border px-4 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'border-[#111110] bg-[#111110] text-[#FAF9F6]'
                    : 'border-[#E5DED3] bg-[#FFFFFF] text-[#4A4239] hover:border-[#111110] hover:text-[#111110]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="inline-flex h-9 items-center gap-1.5 border border-[#C9B9A3] bg-[#F4EFE7] px-3 text-xs text-[#111110] cursor-pointer"
            >
              <span>Search: “{searchQuery}”</span>
              <X className="h-3.5 w-3.5" />
            </button>
          )}

          <div className="flex items-center gap-2 border border-[#E5DED3] bg-[#FFFFFF] px-3 h-9">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6E6255]" />
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-transparent text-xs font-medium text-[#111110] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="newest">Sort: Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="discount-desc">Biggest Discount</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="mt-16 border border-[#E5DED3] bg-[#FFFFFF] px-6 py-20 text-center">
          <h2 className="font-serif text-2xl font-medium text-[#111110]">No matching pieces found</h2>
          <p className="mt-2 text-sm text-[#52493F]">
            Try clearing your search or exploring another category in the collection.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              openCategory('all');
            }}
            className="mt-6 h-11 bg-[#111110] px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] hover:bg-[#2E2B28] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-7">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};
