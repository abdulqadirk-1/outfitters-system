import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, CreditCard, Lock, Truck } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { BRAND_INFO, formatPrice } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { CustomerInfo, OrderRecord, PaymentMethod } from '../types/store';
import { EditorialImage } from './EditorialImage';
import { WhatsAppIcon } from './Icons';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    cartSubtotal,
    shippingFee,
    cartTotal,
    customerProfile,
    placeOrder,
    navigateTo,
    openCategory,
  } = useStore();

  const [form, setForm] = useState<CustomerInfo>({
    fullName: customerProfile.fullName || '',
    email: customerProfile.email || '',
    phone: customerProfile.phone || '',
    address: customerProfile.address || '',
    city: customerProfile.city || 'Lahore',
    postalCode: customerProfile.postalCode || '',
    notes: customerProfile.notes || '',
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const enrichedCart = cart
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.phone.trim() || !form.address.trim() || !form.city.trim()) {
      setErrorMsg('Please fill in your name, phone number, street address, and city.');
      return;
    }
    setErrorMsg(null);
    const created = placeOrder(form, paymentMethod);
    setConfirmedOrder(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="border border-[#E5DED3] bg-[#FFFFFF] p-7 sm:p-12">
          <div className="flex items-center gap-3 text-[#2B4A38]">
            <CheckCircle2 className="h-7 w-7 shrink-0" strokeWidth={1.6} />
            <p className="text-xs font-semibold tracking-[0.18em] uppercase">
              Order Confirmed
            </p>
          </div>

          <h1 className="mt-4 font-serif text-3xl font-medium text-[#111110] sm:text-4xl">
            Thank you, {confirmedOrder.customer.fullName}
          </h1>
          <p className="mt-2 text-sm text-[#52493F]">
            Order <strong className="font-semibold text-[#111110] tabular-nums">{confirmedOrder.orderNumber}</strong> has been received — {confirmedOrder.status}.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#E5DED3] py-6 text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs uppercase tracking-wider text-[#8A7E70]">Shipping Address</p>
              <p className="mt-1.5 font-medium text-[#111110]">{confirmedOrder.customer.fullName}</p>
              <p className="text-[#52493F]">{confirmedOrder.customer.address}</p>
              <p className="text-[#52493F]">
                {confirmedOrder.customer.city}
                {confirmedOrder.customer.postalCode ? ` · ${confirmedOrder.customer.postalCode}` : ''}
              </p>
              <p className="mt-1 text-[#52493F] tabular-nums">{confirmedOrder.customer.phone}</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider text-[#8A7E70]">Payment Method</p>
              <p className="mt-1.5 font-medium text-[#111110]">
                {confirmedOrder.paymentMethod === 'cod'
                  ? 'Cash on Delivery (Pay upon arrival)'
                  : 'Direct Bank Transfer'}
              </p>
              <p className="mt-3 text-xs uppercase tracking-wider text-[#8A7E70]">Order Total</p>
              <p className="mt-1 text-xl font-semibold text-[#111110] tabular-nums">
                {formatPrice(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <ul className="mt-6 space-y-4">
            {confirmedOrder.items.map((item) => (
              <li
                key={`${item.productId}-${item.size}-${item.color}`}
                className="flex items-center justify-between gap-4 text-sm"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <EditorialImage image={item.image} alt={item.name} className="h-16 w-12 shrink-0" />
                  <div className="min-w-0">
                    <p className="truncate font-medium text-[#111110]">{item.name}</p>
                    <p className="text-xs text-[#6E6255]">
                      {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium tabular-nums text-[#111110] shrink-0">
                  {formatPrice(item.unitPrice * item.quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="h-12 bg-[#111110] px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] hover:bg-[#2E2B28] cursor-pointer"
            >
              Continue Shopping
            </button>
            <a
              href={`https://wa.me/923211218315?text=${encodeURIComponent(
                `Hello OUTFITTERS, I just placed order ${confirmedOrder.orderNumber} for ${formatPrice(confirmedOrder.total)}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 border border-[#111110] px-6 text-xs font-medium tracking-[0.12em] uppercase text-[#111110] hover:bg-[#F4EFE7]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Confirm via WhatsApp
            </a>
          </div>
        </div>
      </section>
    );
  }

  if (enrichedCart.length === 0) {
    return (
      <section className="mx-auto max-w-xl px-4 py-24 text-center">
        <h1 className="font-serif text-4xl font-medium text-[#111110]">Your bag is empty</h1>
        <p className="mt-3 text-sm text-[#52493F]">
          Add items from our new arrivals or seasonal collections before checking out.
        </p>
        <button
          type="button"
          onClick={() => openCategory('all')}
          className="mt-7 h-12 bg-[#111110] px-8 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] hover:bg-[#2E2B28] cursor-pointer"
        >
          Shop Collection
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-10 sm:px-6 lg:px-10 lg:py-14">
      <button
        type="button"
        onClick={() => openCategory('all')}
        className="inline-flex items-center gap-2 text-xs font-medium text-[#52493F] hover:text-[#111110] cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Continue Shopping
      </button>

      <h1 className="mt-4 font-serif text-4xl font-medium text-[#111110]">Checkout</h1>

      <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Customer & Payment Info */}
        <div className="space-y-8 lg:col-span-7">
          <div className="border border-[#E5DED3] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-[#111110]">Contact & Shipping Details</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="fullName" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  Full Name *
                </label>
                <input
                  id="fullName"
                  type="text"
                  required
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  placeholder="e.g. Ayesha Khan"
                  className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  Phone Number *
                </label>
                <input
                  id="phone"
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="03XX XXXXXXX"
                  className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm text-[#111110] tabular-nums focus:border-[#111110] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="name@example.com"
                  className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="address" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  Street Address *
                </label>
                <input
                  id="address"
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="House / Apartment, Street, Area"
                  className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="city" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  City *
                </label>
                <input
                  id="city"
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  placeholder="Lahore, Karachi, Islamabad..."
                  className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="postalCode" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  Postal Code
                </label>
                <input
                  id="postalCode"
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                  placeholder="54000"
                  className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm text-[#111110] tabular-nums focus:border-[#111110] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="notes" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                  Delivery Notes (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={2}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Any special delivery instructions or preferred timing"
                  className="mt-1.5 w-full border border-[#D4C9BA] bg-[#FAF9F6] p-3.5 text-sm text-[#111110] focus:border-[#111110] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="border border-[#E5DED3] bg-[#FFFFFF] p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-medium text-[#111110]">Payment Method</h2>
            <div className="mt-5 space-y-3">
              <label
                className={`flex cursor-pointer items-start gap-3.5 border p-4 transition-colors ${
                  paymentMethod === 'cod'
                    ? 'border-[#111110] bg-[#FAF9F6]'
                    : 'border-[#E5DED3] hover:border-[#8A7E70]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                  className="mt-1 accent-[#111110]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium text-sm text-[#111110]">
                    <Truck className="h-4 w-4" strokeWidth={1.6} />
                    Cash on Delivery (COD)
                  </div>
                  <p className="mt-1 text-xs text-[#6E6255]">
                    Pay in cash to the courier when your sealed OUTFITTERS parcel arrives at your doorstep.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer items-start gap-3.5 border p-4 transition-colors ${
                  paymentMethod === 'bank-transfer'
                    ? 'border-[#111110] bg-[#FAF9F6]'
                    : 'border-[#E5DED3] hover:border-[#8A7E70]'
                }`}
              >
                <input
                  type="radio"
                  name="paymentMethod"
                  checked={paymentMethod === 'bank-transfer'}
                  onChange={() => setPaymentMethod('bank-transfer')}
                  className="mt-1 accent-[#111110]"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 font-medium text-sm text-[#111110]">
                    <CreditCard className="h-4 w-4" strokeWidth={1.6} />
                    Direct Bank Transfer
                  </div>
                  <p className="mt-1 text-xs text-[#6E6255]">
                    Receive verified transfer instructions via WhatsApp ({BRAND_INFO.phoneDisplay}) right after placing your order.
                  </p>
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right: Order Summary */}
        <aside className="lg:col-span-5">
          <div className="border border-[#E5DED3] bg-[#F4EFE7] p-6 sm:p-8 lg:sticky lg:top-24">
            <h2 className="font-serif text-2xl font-medium text-[#111110]">Order Summary</h2>

            <ul className="mt-6 max-h-[340px] space-y-4 overflow-y-auto pr-1">
              {enrichedCart.map((item) => (
                <li
                  key={`${item.productId}-${item.size}-${item.color}`}
                  className="flex items-center gap-4 border-b border-[#E5DED3] pb-4"
                >
                  <EditorialImage
                    image={item.product.primaryImage}
                    alt={item.product.name}
                    className="h-20 w-16 shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#111110]">{item.product.name}</p>
                    <p className="mt-0.5 text-xs text-[#6E6255]">
                      {item.size} · {item.color} · Qty {item.quantity}
                    </p>
                  </div>
                  <span className="text-sm font-medium tabular-nums text-[#111110] shrink-0">
                    {formatPrice(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="mt-6 space-y-2.5 text-sm">
              <div className="flex items-center justify-between text-[#52493F]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums font-medium text-[#111110]">{formatPrice(cartSubtotal)}</dd>
              </div>
              <div className="flex items-center justify-between text-[#52493F]">
                <dt>Shipping</dt>
                <dd className="tabular-nums font-medium text-[#111110]">
                  {shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}
                </dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#D4C9BA] pt-3.5 text-base font-semibold text-[#111110]">
                <dt>Total</dt>
                <dd className="tabular-nums">{formatPrice(cartTotal)}</dd>
              </div>
            </dl>

            {errorMsg && (
              <p className="mt-4 text-xs font-medium text-[#8C2F2F]">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="mt-6 flex h-13 w-full items-center justify-center gap-2 bg-[#111110] text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5" />
              Place Order · {formatPrice(cartTotal)}
            </button>

            <p className="mt-3 text-center text-[11px] text-[#6E6255]">
              Questions before ordering? Call or WhatsApp{' '}
              <a href={BRAND_INFO.phoneHref} className="font-medium text-[#111110] underline">
                {BRAND_INFO.phoneDisplay}
              </a>
            </p>
          </div>
        </aside>
      </form>
    </section>
  );
};
