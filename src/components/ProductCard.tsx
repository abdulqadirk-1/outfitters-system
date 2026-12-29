import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types/store';
import { formatPrice } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { openProduct, isWishlisted, toggleWishlist, addToCart } = useStore();
  const saved = isWishlisted(product.id);
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    addToCart(product, defaultSize, product.colors[0].name, 1, true);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article
      onClick={() => openProduct(product.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openProduct(product.id);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`View details for ${product.name}`}
      className="group flex h-full cursor-pointer flex-col text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-[#111110]"
    >
      {/* Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4EFE7]">
        <EditorialImage
          image={product.primaryImage}
          alt={product.name}
          className="h-full w-full"
          imgClassName="group-hover:brightness-[0.97]"
        />

        {/* Subtle single quiet tag top-left (zero badge spam) */}
        {product.tag && (
          <span className="pointer-events-none absolute top-3 left-3 bg-[#FAF9F6]/92 px-2.5 py-1 text-[11px] font-medium tracking-wide text-[#111110] backdrop-blur-xs">
            {product.tag}
          </span>
        )}

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-full transition-all duration-200 cursor-pointer ${
            saved
              ? 'bg-[#111110] text-[#FAF9F6]'
              : 'bg-[#FAF9F6]/92 text-[#111110] hover:bg-[#111110] hover:text-[#FAF9F6]'
          }`}
        >
          <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.7} />
        </button>

        {/* Quick Add Bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#111110]/94 px-4 py-3 text-[#FAF9F6] opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 md:block hidden">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="flex w-full items-center justify-center gap-2 text-xs font-medium tracking-wider uppercase cursor-pointer"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.8} />
            Quick Add · {product.sizes.includes('M') ? 'Size M' : product.sizes[0]}
          </button>
        </div>
      </div>

      {/* Product Metadata — uniform field order & aligned price baseline */}
      <div className="flex flex-1 flex-col pt-3.5">
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#6E6255]">
          <span className="truncate">{product.categoryLabel}</span>
          {discountPct > 0 && (
            <span className="tabular-nums shrink-0 font-medium text-[#111110]">-{discountPct}%</span>
          )}
        </div>

        <h3 className="mt-1 text-[15px] font-medium leading-snug text-[#111110] group-hover:underline underline-offset-4 decoration-[#C9B9A3]">
          {product.name}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
          <div className="flex items-baseline gap-2.5 tabular-nums">
            <span className="text-[15px] font-semibold text-[#111110]">
              {formatPrice(product.price)}
            </span>
            {product.originalPrice > product.price && (
              <span className="text-xs text-[#8A7E70] line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-[#E5DED3] bg-[#FFFFFF] px-3 text-[11px] font-medium text-[#111110] transition-colors hover:border-[#111110] hover:bg-[#111110] hover:text-[#FAF9F6] cursor-pointer md:px-2.5"
          >
            <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.7} />
            <span className="whitespace-nowrap">Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};
