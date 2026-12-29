import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  CartItem,
  CategorySlug,
  ContactInquiry,
  CustomerInfo,
  InfoModalType,
  OrderRecord,
  PageView,
  PaymentMethod,
  Product,
} from '../types/store';
import { BRAND_INFO } from '../data/brand';
import { PRODUCTS } from '../data/products';

const STORAGE_KEYS = {
  cart: 'outfitters_cart_v1',
  wishlist: 'outfitters_wishlist_v1',
  orders: 'outfitters_orders_v1',
  profile: 'outfitters_profile_v1',
  newsletter: 'outfitters_newsletter_v1',
  inquiries: 'outfitters_inquiries_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  // Navigation
  currentPage: PageView;
  activeCategory: CategorySlug;
  selectedProductId: string | null;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  navigateTo: (page: PageView, options?: { category?: CategorySlug; productId?: string; search?: string }) => void;
  openProduct: (productId: string) => void;
  openCategory: (category: CategorySlug) => void;

  // Drawers & Modals
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isWishlistOpen: boolean;
  setIsWishlistOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAccountOpen: boolean;
  setIsAccountOpen: (open: boolean) => void;
  activeInfoModal: InfoModalType;
  setActiveInfoModal: (modal: InfoModalType) => void;

  // Cart
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  shippingFee: number;
  cartTotal: number;
  addToCart: (product: Product, size: string, color: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQuantity: (productId: string, size: string, color: string, delta: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  clearCart: () => void;

  // Wishlist
  wishlist: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => void;

  // Orders & Profile
  orders: OrderRecord[];
  lastOrder: OrderRecord | null;
  customerProfile: CustomerInfo;
  updateCustomerProfile: (info: CustomerInfo) => void;
  placeOrder: (customer: CustomerInfo, paymentMethod: PaymentMethod) => OrderRecord;

  // Newsletter & Contact
  newsletterEmails: string[];
  subscribeNewsletter: (email: string) => { ok: boolean; message: string };
  inquiries: ContactInquiry[];
  submitInquiry: (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => void;

  // Toast
  toast: ToastMessage | null;
  showToast: (text: string) => void;
  dismissToast: () => void;
}

const DEFAULT_PROFILE: CustomerInfo = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: 'Lahore',
  postalCode: '',
  notes: '',
};

const StoreContext = createContext<StoreContextValue | null>(null);

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [activeInfoModal, setActiveInfoModal] = useState<InfoModalType>(null);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage(STORAGE_KEYS.orders, []));
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [customerProfile, setCustomerProfile] = useState<CustomerInfo>(() =>
    readStorage(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );
  const [newsletterEmails, setNewsletterEmails] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.newsletter, [])
  );
  const [inquiries, setInquiries] = useState<ContactInquiry[]>(() =>
    readStorage(STORAGE_KEYS.inquiries, [])
  );

  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart)); } catch { /* ignore */ }
  }, [cart]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist)); } catch { /* ignore */ }
  }, [wishlist]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders)); } catch { /* ignore */ }
  }, [orders]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(customerProfile)); } catch { /* ignore */ }
  }, [customerProfile]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(newsletterEmails)); } catch { /* ignore */ }
  }, [newsletterEmails]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries)); } catch { /* ignore */ }
  }, [inquiries]);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === toast.id ? null : prev));
    }, 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const dismissToast = useCallback(() => setToast(null), []);

  // Lock scroll when any overlay drawer is open
  useEffect(() => {
    const anyOpen = isCartOpen || isWishlistOpen || isSearchOpen || isAccountOpen || activeInfoModal !== null;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen, isWishlistOpen, isSearchOpen, isAccountOpen, activeInfoModal]);

  const navigateTo = useCallback(
    (page: PageView, options?: { category?: CategorySlug; productId?: string; search?: string }) => {
      if (options?.category !== undefined) setActiveCategory(options.category);
      if (options?.productId !== undefined) setSelectedProductId(options.productId);
      if (options?.search !== undefined) setSearchQuery(options.search);
      setCurrentPage(page);
      setIsSearchOpen(false);
      setIsCartOpen(false);
      setIsWishlistOpen(false);
      setIsAccountOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const openProduct = useCallback(
    (productId: string) => {
      navigateTo('product', { productId });
    },
    [navigateTo]
  );

  const openCategory = useCallback(
    (category: CategorySlug) => {
      navigateTo('shop', { category, search: '' });
    },
    [navigateTo]
  );

  const addToCart = useCallback(
    (product: Product, size: string, color: string, quantity = 1, openDrawer = true) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (item) => item.productId === product.id && item.size === size && item.color === color
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
          return updated;
        }
        return [...prev, { productId: product.id, size, color, quantity }];
      });
      showToast(`Added ${product.name} (${size}) to your bag`);
      if (openDrawer) setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQuantity = useCallback(
    (productId: string, size: string, color: string, delta: number) => {
      setCart((prev) =>
        prev
          .map((item) => {
            if (item.productId === productId && item.size === size && item.color === color) {
              return { ...item, quantity: item.quantity + delta };
            }
            return item;
          })
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string, size: string, color: string) => {
      setCart((prev) =>
        prev.filter((item) => !(item.productId === productId && item.size === size && item.color === color))
      );
      showToast('Item removed from bag');
    },
    [showToast]
  );

  const clearCart = useCallback(() => setCart([]), []);

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast(product ? `Removed ${product.name} from wishlist` : 'Removed from wishlist');
          return prev.filter((id) => id !== productId);
        }
        showToast(product ? `Saved ${product.name} to wishlist` : 'Saved to wishlist');
        return [productId, ...prev];
      });
    },
    [showToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= BRAND_INFO.freeShippingThreshold ? 0 : BRAND_INFO.standardShippingFee;
  }, [cartSubtotal]);

  const cartTotal = cartSubtotal + shippingFee;

  const updateCustomerProfile = useCallback((info: CustomerInfo) => {
    setCustomerProfile(info);
    showToast('Profile details saved');
  }, [showToast]);

  const placeOrder = useCallback(
    (customer: CustomerInfo, paymentMethod: PaymentMethod): OrderRecord => {
      const orderItems = cart
        .map((item) => {
          const product = PRODUCTS.find((p) => p.id === item.productId);
          if (!product) return null;
          return {
            productId: product.id,
            name: product.name,
            image: product.primaryImage,
            size: item.size,
            color: item.color,
            quantity: item.quantity,
            unitPrice: product.price,
          };
        })
        .filter((x): x is NonNullable<typeof x> => x !== null);

      const subtotal = orderItems.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
      const fee = subtotal >= BRAND_INFO.freeShippingThreshold ? 0 : BRAND_INFO.standardShippingFee;
      const orderNumber = `OFT-${String(1040 + orders.length + 1).padStart(4, '0')}`;

      const newOrder: OrderRecord = {
        orderNumber,
        createdAt: new Date().toISOString(),
        items: orderItems,
        subtotal,
        shippingFee: fee,
        total: subtotal + fee,
        paymentMethod,
        customer,
        status: paymentMethod === 'cod' ? 'Confirmed — Preparing Shipment (COD)' : 'Confirmed — Awaiting Transfer',
      };

      setOrders((prev) => [newOrder, ...prev]);
      setLastOrder(newOrder);
      setCustomerProfile(customer);
      setCart([]);
      showToast(`Order ${orderNumber} placed successfully`);
      return newOrder;
    },
    [cart, orders.length, showToast]
  );

  const subscribeNewsletter = useCallback(
    (email: string): { ok: boolean; message: string } => {
      const cleaned = email.trim().toLowerCase();
      if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
        return { ok: false, message: 'Please enter a valid email address.' };
      }
      if (newsletterEmails.includes(cleaned)) {
        return { ok: true, message: 'You are already part of our fashion community.' };
      }
      setNewsletterEmails((prev) => [cleaned, ...prev]);
      showToast('Welcome to the OUTFITTERS community');
      return { ok: true, message: 'Thank you for subscribing. Watch your inbox for private releases.' };
    },
    [newsletterEmails, showToast]
  );

  const submitInquiry = useCallback(
    (inquiry: Omit<ContactInquiry, 'id' | 'createdAt'>) => {
      const record: ContactInquiry = {
        ...inquiry,
        id: `INQ-${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setInquiries((prev) => [record, ...prev]);
      showToast('Message received. Our concierge will respond shortly.');
    },
    [showToast]
  );

  const value: StoreContextValue = {
    currentPage,
    activeCategory,
    selectedProductId,
    searchQuery,
    setSearchQuery,
    navigateTo,
    openProduct,
    openCategory,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    isSearchOpen,
    setIsSearchOpen,
    isAccountOpen,
    setIsAccountOpen,
    activeInfoModal,
    setActiveInfoModal,
    cart,
    cartCount,
    cartSubtotal,
    shippingFee,
    cartTotal,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    wishlist,
    isWishlisted,
    toggleWishlist,
    orders,
    lastOrder,
    customerProfile,
    updateCustomerProfile,
    placeOrder,
    newsletterEmails,
    subscribeNewsletter,
    inquiries,
    submitInquiry,
    toast,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
