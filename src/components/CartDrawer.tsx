import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND_INFO, formatPrice } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    updateCartQuantity,
    removeFromCart,
    navigateTo,
    openCategory,
    openProduct,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, BRAND_INFO.freeShippingThreshold - cartSubtotal);
  const progressPct = Math.min(100, (cartSubtotal / BRAND_INFO.freeShippingThreshold) * 100);

  const items = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping bag">
      <div
        className="fixed inset-0 bg-[#111110]/45 animate-fade-in"
        onClick={() => setIsCartOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl animate-slide-right">
        {/* Header */}
        <div className="flex h-16 items-center justify-between border-b border-[#E5DED3] px-6">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-4 w-4 text-[#111110]" strokeWidth={1.7} />
            <h2 className="font-serif text-xl font-medium text-[#111110]">
              Shopping Bag <span className="text-sm font-sans text-[#6E6255] tabular-nums">({cartCount})</span>
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center text-[#111110] hover:bg-[#EDE6DA] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Free Shipping Bar */}
        {items.length > 0 && (
          <div className="border-b border-[#E5DED3] bg-[#F4EFE7] px-6 py-3">
            <p className="text-xs text-[#3E3730]">
              {remainingForFree === 0
                ? 'Complimentary nationwide shipping unlocked.'
                : `Add ${formatPrice(remainingForFree)} more for complimentary shipping.`}
            </p>
            <div className="mt-2 h-1 w-full bg-[#DDD3C4]">
              <div
                className="h-full bg-[#111110] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="h-10 w-10 text-[#C9B9A3]" strokeWidth={1.2} />
              <p className="mt-4 font-serif text-2xl text-[#111110]">Your bag is empty</p>
              <p className="mt-1.5 text-sm text-[#6E6255]">
                Explore our new arrivals and timeless essentials.
              </p>
              <button
                type="button"
                onClick={() => openCategory('new-arrivals')}
                className="mt-6 h-11 bg-[#111110] px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] cursor-pointer"
              >
                Shop New Arrivals
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#E5DED3]">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex gap-4 py-4"
                >
                  <button
                    type="button"
                    onClick={() => openProduct(item.product.id)}
                    className="h-24 w-20 shrink-0 overflow-hidden bg-[#F4EFE7] cursor-pointer"
                  >
                    <EditorialImage
                      image={item.product.primaryImage}
                      alt={item.product.name}
                      className="h-full w-full"
                    />
                  </button>

                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => openProduct(item.product.id)}
                        className="truncate text-left text-sm font-medium text-[#111110] hover:underline cursor-pointer"
                      >
                        {item.product.name}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.productId, item.size, item.color)}
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#8A7E70] hover:text-[#111110] cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>

                    <p className="mt-0.5 text-xs text-[#6E6255]">
                      {item.size} · {item.color}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex h-8 items-center border border-[#D4C9BA] bg-[#FFFFFF]">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.productId, item.size, item.color, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-full w-7 items-center justify-center text-[#111110] hover:bg-[#F4EFE7] cursor-pointer"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-medium tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.productId, item.size, item.color, 1)}
                          aria-label="Increase quantity"
                          className="flex h-full w-7 items-center justify-center text-[#111110] hover:bg-[#F4EFE7] cursor-pointer"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold tabular-nums text-[#111110]">
                        {formatPrice(item.product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && (
          <div className="border-t border-[#E5DED3] bg-[#FFFFFF] p-6">
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between text-[#52493F]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums font-medium text-[#111110]">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex justify-between text-[#52493F]">
                <dt>Shipping</dt>
                <dd className="tabular-nums font-medium text-[#111110]">
                  {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[#E5DED3] pt-3 text-base font-semibold text-[#111110]">
                <dt>Estimated Total</dt>
                <dd className="tabular-nums">{formatPrice(cartTotal)}</dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => navigateTo('checkout')}
              className="mt-5 h-12 w-full bg-[#111110] text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] cursor-pointer"
            >
              Proceed to Checkout
            </button>
            <p className="mt-2.5 text-center text-[11px] text-[#6E6255]">
              Cash on Delivery & nationwide shipping available
            </p>
          </div>
        )}
      </aside>
    </div>
  );
};
