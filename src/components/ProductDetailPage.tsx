import React, { useState, useEffect, useMemo } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND_INFO, formatPrice } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';
import { ProductCard } from './ProductCard';

export const ProductDetailPage: React.FC = () => {
  const {
    selectedProductId,
    openCategory,
    addToCart,
    isWishlisted,
    toggleWishlist,
    setActiveInfoModal,
  } = useStore();

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === selectedProductId) || PRODUCTS[0],
    [selectedProductId]
  );

  const [selectedSize, setSelectedSize] = useState(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [selectedColor, setSelectedColor] = useState(product.colors[0].name);
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState<'detail' | 'lookbook'>('detail');
  const [openAccordion, setOpenAccordion] = useState<'fabric' | 'care' | 'shipping' | null>('fabric');

  useEffect(() => {
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setSelectedColor(product.colors[0].name);
    setQuantity(1);
    setActiveImage('detail');
  }, [product]);

  const saved = isWishlisted(product.id);
  const discountPct = Math.round(
    ((product.originalPrice - product.price) / product.originalPrice) * 100
  );

  const related = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.id !== product.id && (p.type === product.type || p.audience === product.audience)
    ).slice(0, 4);
  }, [product]);

  const handleAdd = () => {
    addToCart(product, selectedSize, selectedColor, quantity, true);
  };

  return (
    <div className="bg-[#FAF9F6]">
      <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-6 lg:px-10 lg:py-12">
        {/* Back / Breadcrumb */}
        <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#E5DED3] pb-4 text-xs text-[#6E6255]">
          <button
            type="button"
            onClick={() => openCategory('all')}
            className="inline-flex items-center gap-2 font-medium text-[#111110] hover:underline underline-offset-4 cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Shop
          </button>
          <span className="truncate">
            {product.categoryLabel} · {product.sku}
          </span>
        </div>

        {/* Two-Column Contiguous PDP Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Gallery */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <div className="aspect-[3/4] w-full overflow-hidden bg-[#F4EFE7]">
                {activeImage === 'detail' ? (
                  <EditorialImage
                    image={product.primaryImage}
                    alt={product.name}
                    className="h-full w-full"
                    loading="eager"
                  />
                ) : (
                  <EditorialImage
                    image={{ src: product.lookbookImage, objectPosition: '50% 25%' }}
                    alt={`${product.name} lookbook view`}
                    className="h-full w-full"
                    loading="eager"
                  />
                )}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setActiveImage('detail')}
                  className={`flex items-center gap-3 border p-2 text-left transition-colors cursor-pointer ${
                    activeImage === 'detail'
                      ? 'border-[#111110] bg-[#FFFFFF]'
                      : 'border-[#E5DED3] bg-transparent hover:border-[#8A7E70]'
                  }`}
                >
                  <EditorialImage
                    image={product.primaryImage}
                    alt="Garment focus"
                    className="h-14 w-12 shrink-0"
                  />
                  <span className="text-xs font-medium text-[#111110]">Garment Focus</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage('lookbook')}
                  className={`flex items-center gap-3 border p-2 text-left transition-colors cursor-pointer ${
                    activeImage === 'lookbook'
                      ? 'border-[#111110] bg-[#FFFFFF]'
                      : 'border-[#E5DED3] bg-transparent hover:border-[#8A7E70]'
                  }`}
                >
                  <EditorialImage
                    image={{ src: product.lookbookImage, objectPosition: '50% 25%' }}
                    alt="Full lookbook"
                    className="h-14 w-12 shrink-0"
                  />
                  <span className="text-xs font-medium text-[#111110]">Full Lookbook</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between gap-2 text-xs text-[#6E6255]">
              <span>{product.categoryLabel}</span>
              <span className="inline-flex items-center gap-1 tabular-nums text-[#111110]">
                <Star className="h-3.5 w-3.5 fill-[#111110]" />
                {product.rating.toFixed(1)} ({product.reviewCount})
              </span>
            </div>

            <h1 className="mt-2 font-serif text-3xl font-medium leading-tight text-[#111110] sm:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex flex-wrap items-baseline gap-3 tabular-nums">
              <span className="text-2xl font-semibold text-[#111110]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-base text-[#8A7E70] line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="text-xs font-medium text-[#8C775E]">
                    Save {discountPct}%
                  </span>
                </>
              )}
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#4A4239]">{product.description}</p>

            {/* Color Selection */}
            <div className="mt-7 border-t border-[#E5DED3] pt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium uppercase tracking-wider text-[#111110]">
                  Color
                </span>
                <span className="text-[#6E6255]">{selectedColor}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color.name)}
                      aria-label={`Select color ${color.name}`}
                      className={`flex items-center gap-2 border px-3 py-2 text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-[#111110] bg-[#FFFFFF] font-medium text-[#111110]'
                          : 'border-[#E5DED3] text-[#52493F] hover:border-[#8A7E70]'
                      }`}
                    >
                      <span
                        className="h-4 w-4 rounded-full border border-[#000000]/15"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium uppercase tracking-wider text-[#111110]">
                  Size
                </span>
                <button
                  type="button"
                  onClick={() => setActiveInfoModal('size-guide')}
                  className="inline-flex items-center gap-1.5 text-[#52493F] underline underline-offset-4 hover:text-[#111110] cursor-pointer"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide
                </button>
              </div>
              <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                {product.sizes.map((size) => {
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-11 border text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-[#111110] bg-[#111110] text-[#FAF9F6]'
                          : 'border-[#E5DED3] bg-[#FFFFFF] text-[#111110] hover:border-[#111110]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity + Primary Actions */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-12 w-full items-center justify-between border border-[#D4C9BA] bg-[#FFFFFF] sm:w-32 shrink-0">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-full w-10 items-center justify-center text-[#111110] hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="text-sm font-medium tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-full w-10 items-center justify-center text-[#111110] hover:bg-[#F4EFE7] cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex h-12 flex-1 items-center justify-center gap-2 bg-[#111110] px-6 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.7} />
                Add to Cart
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
                className={`flex h-12 w-full items-center justify-center border transition-colors sm:w-12 shrink-0 cursor-pointer ${
                  saved
                    ? 'border-[#111110] bg-[#111110] text-[#FAF9F6]'
                    : 'border-[#D4C9BA] bg-[#FFFFFF] text-[#111110] hover:border-[#111110]'
                }`}
              >
                <Heart className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} strokeWidth={1.7} />
              </button>
            </div>

            <p className="mt-3 text-xs text-[#6E6255]">
              {product.stockCount <= 8
                ? `Only ${product.stockCount} remaining in stock · Cash on Delivery available`
                : 'In stock · Ships within 24 hours · Cash on Delivery available'}
            </p>

            {/* Trust Strip */}
            <div className="mt-7 grid grid-cols-3 gap-3 border-y border-[#E5DED3] py-5 text-center text-[11px] text-[#52493F]">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#111110]" strokeWidth={1.5} />
                <span>Free over {formatPrice(BRAND_INFO.freeShippingThreshold)}</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <RotateCcw className="h-4 w-4 text-[#111110]" strokeWidth={1.5} />
                <span>14-Day Exchange</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#111110]" strokeWidth={1.5} />
                <span>Cash on Delivery</span>
              </div>
            </div>

            {/* Detail Accordions */}
            <div className="mt-2 divide-y divide-[#E5DED3]">
              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'fabric' ? null : 'fabric')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-wider text-[#111110] cursor-pointer"
                >
                  <span>Composition & Fit</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openAccordion === 'fabric' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === 'fabric' && (
                  <div className="pb-4 text-sm text-[#52493F] space-y-1.5">
                    <p><strong className="font-medium text-[#111110]">Material:</strong> {product.fabric}</p>
                    <p><strong className="font-medium text-[#111110]">Fit:</strong> {product.fit}</p>
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-wider text-[#111110] cursor-pointer"
                >
                  <span>Garment Care</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openAccordion === 'care' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === 'care' && (
                  <ul className="pb-4 text-sm text-[#52493F] space-y-1 list-disc pl-5">
                    {product.care.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                  className="flex w-full items-center justify-between py-4 text-left text-xs font-medium uppercase tracking-wider text-[#111110] cursor-pointer"
                >
                  <span>Delivery & Returns</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${openAccordion === 'shipping' ? 'rotate-180' : ''}`}
                  />
                </button>
                {openAccordion === 'shipping' && (
                  <p className="pb-4 text-sm text-[#52493F] leading-relaxed">
                    Dispatched nationwide within 24 hours. Pay via Cash on Delivery or bank transfer. For quick assistance call or WhatsApp{' '}
                    <a href={BRAND_INFO.phoneHref} className="font-medium text-[#111110] underline">
                      {BRAND_INFO.phoneDisplay}
                    </a>.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-20 border-t border-[#E5DED3] pt-14">
            <h2 className="font-serif text-3xl font-medium text-[#111110]">You May Also Like</h2>
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
