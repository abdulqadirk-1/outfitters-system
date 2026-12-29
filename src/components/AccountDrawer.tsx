import React, { useState } from 'react';
import { Package, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../data/brand';

export const AccountDrawer: React.FC = () => {
  const {
    isAccountOpen,
    setIsAccountOpen,
    orders,
    wishlist,
    customerProfile,
    updateCustomerProfile,
    setIsWishlistOpen,
  } = useStore();

  const [tab, setTab] = useState<'orders' | 'profile'>('orders');
  const [form, setForm] = useState(customerProfile);

  if (!isAccountOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateCustomerProfile(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Account">
      <div
        className="fixed inset-0 bg-[#111110]/45 animate-fade-in"
        onClick={() => setIsAccountOpen(false)}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF9F6] shadow-2xl animate-slide-right">
        <div className="flex h-16 items-center justify-between border-b border-[#E5DED3] px-6">
          <div className="flex items-center gap-2.5">
            <User className="h-4 w-4 text-[#111110]" strokeWidth={1.7} />
            <h2 className="font-serif text-xl font-medium text-[#111110]">My Account</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsAccountOpen(false)}
            aria-label="Close account"
            className="flex h-9 w-9 items-center justify-center text-[#111110] hover:bg-[#EDE6DA] cursor-pointer"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
        </div>

        {/* Summary & Tabs */}
        <div className="border-b border-[#E5DED3] bg-[#F4EFE7] px-6 py-4">
          <p className="text-sm font-medium text-[#111110]">
            {customerProfile.fullName ? `Welcome back, ${customerProfile.fullName}` : 'OUTFITTERS Client Profile'}
          </p>
          <div className="mt-2 flex items-center gap-4 text-xs text-[#52493F]">
            <span className="tabular-nums">{orders.length} Orders</span>
            <span>·</span>
            <button
              type="button"
              onClick={() => {
                setIsAccountOpen(false);
                setIsWishlistOpen(true);
              }}
              className="underline underline-offset-4 hover:text-[#111110] cursor-pointer tabular-nums"
            >
              {wishlist.length} Saved Items
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 border-b border-[#E5DED3] text-xs font-medium uppercase tracking-wider">
          <button
            type="button"
            onClick={() => setTab('orders')}
            className={`py-3.5 cursor-pointer ${
              tab === 'orders' ? 'border-b-2 border-[#111110] text-[#111110]' : 'text-[#6E6255]'
            }`}
          >
            Order History
          </button>
          <button
            type="button"
            onClick={() => setTab('profile')}
            className={`py-3.5 cursor-pointer ${
              tab === 'profile' ? 'border-b-2 border-[#111110] text-[#111110]' : 'text-[#6E6255]'
            }`}
          >
            Saved Details
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {tab === 'orders' ? (
            orders.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center py-12">
                <Package className="h-10 w-10 text-[#C9B9A3]" strokeWidth={1.2} />
                <p className="mt-4 font-serif text-2xl text-[#111110]">No orders yet</p>
                <p className="mt-1.5 text-sm text-[#6E6255]">
                  Your Cash on Delivery and transfer orders will appear here after checkout.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.orderNumber} className="border border-[#E5DED3] bg-[#FFFFFF] p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#111110] tabular-nums">{order.orderNumber}</span>
                      <span className="text-[#6E6255] tabular-nums">
                        {new Date(order.createdAt).toLocaleDateString('en-PK')}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#2B4A38]">{order.status}</p>
                    <p className="mt-2 text-xs text-[#52493F]">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'} · Total{' '}
                      <strong className="font-semibold text-[#111110] tabular-nums">
                        {formatPrice(order.total)}
                      </strong>
                    </p>
                  </div>
                ))}
              </div>
            )
          ) : (
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52493F]">Full Name</label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="mt-1 h-10 w-full border border-[#D4C9BA] bg-[#FFFFFF] px-3 text-sm focus:border-[#111110] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52493F]">Phone Number</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="mt-1 h-10 w-full border border-[#D4C9BA] bg-[#FFFFFF] px-3 text-sm tabular-nums focus:border-[#111110] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52493F]">Email</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="mt-1 h-10 w-full border border-[#D4C9BA] bg-[#FFFFFF] px-3 text-sm focus:border-[#111110] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#52493F]">Address</label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="mt-1 h-10 w-full border border-[#D4C9BA] bg-[#FFFFFF] px-3 text-sm focus:border-[#111110] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#52493F]">City</label>
                  <input
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="mt-1 h-10 w-full border border-[#D4C9BA] bg-[#FFFFFF] px-3 text-sm focus:border-[#111110] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#52493F]">Postal Code</label>
                  <input
                    type="text"
                    value={form.postalCode}
                    onChange={(e) => setForm({ ...form, postalCode: e.target.value })}
                    className="mt-1 h-10 w-full border border-[#D4C9BA] bg-[#FFFFFF] px-3 text-sm tabular-nums focus:border-[#111110] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="mt-2 h-11 w-full bg-[#111110] text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] cursor-pointer"
              >
                Save Details
              </button>
            </form>
          )}
        </div>
      </aside>
    </div>
  );
};
