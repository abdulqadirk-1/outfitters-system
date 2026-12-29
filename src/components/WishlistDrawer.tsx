import React from 'react';
import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { formatPrice } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    toggleWishlist,
    addToCart,
    openProduct,
    openCategory,
  } = useStore();

  if (!isWishlistOpen) return null;

  const items = wishlist
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Wishlist">
      <div
        className="fixed inset-0 bg-[#111110]/45 animate-fade-in"
        onClick={() => setIsWishlistOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl animate-slide-right">
        <div className="flex h-16 items-center justify-between border-b border-[#E5DED3] px-6">
          <div className="flex items-center gap-2.5">
            <Heart className="h-4 w-4 text-[#111110]" strokeWidth={1.7} />
            <h2 className="font-serif text-xl font-medium text-[#111110]">
              Wishlist <span className="text-sm font-sans text-[#6E6255] tabular-nums">({items.length})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsWishlistOpen(false)}
            aria-label="Close wishlist"
            className="flex h-9 w-9 items-center justify-center text-[#111110] hover:bg-[#EDE6DA] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <Heart className="h-10 w-10 text-[#C9B9A3]" strokeWidth={1.2} />
              <p className="mt-4 font-serif text-2xl text-[#111110]">No saved pieces yet</p>
              <p className="mt-1.5 text-sm text-[#6E6255]">
                Tap the heart icon on any garment to curate your personal edit.
              </p>
              <button
                type="button"
                onClick={() => openCategory('all')}
                className="mt-6 h-11 bg-[#111110] px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] cursor-pointer"
              >
                Explore Store
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5DED3]">
              {items.map((product) => (
                <li key={product.id} className="flex gap-4 py-4">
                  <button
                    type="button"
                    onClick={() => openProduct(product.id)}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-[#F4EFE7] cursor-pointer"
                  >
                    <EditorialImage image={product.primaryImage} alt={product.name} className="h-full w-full" />
                  </button>
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openProduct(product.id)}
                        className="truncate text-left text-sm font-medium text-[#111110] hover:underline cursor-pointer"
                      >
                        {product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleWishlist(product.id)}
                        aria-label={`Remove ${product.name} from wishlist`}
                        className="text-[#8A7E70] hover:text-[#111110] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>
                    <p className="mt-0.5 text-xs text-[#6E6255]">{product.categoryLabel}</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <span className="text-sm font-semibold tabular-nums text-[#111110]">
                        {formatPrice(product.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
                          addToCart(product, defaultSize, product.colors[0].name, 1, false);
                          toggleWishlist(product.id);
                          setIsWishlistOpen(false);
                        }}
                        className="inline-flex h-8 items-center gap-1.5 bg-[#111110] px-3 text-[11px] font-medium uppercase tracking-wider text-[#FAF9F6] hover:bg-[#2E2B28] cursor-pointer"
                      >
                        <ShoppingBag className="h-3 w-3" />
                        Move to Bag
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </aside>
    </div>
  );
};
