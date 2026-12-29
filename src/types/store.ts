export type CategorySlug =
  | 'all'
  | 'men'
  | 'women'
  | 'kids'
  | 'hoodies'
  | 't-shirts'
  | 'jeans'
  | 'jackets'
  | 'accessories'
  | 'new-arrivals'
  | 'offers';

export type AudienceSlug = 'men' | 'women' | 'kids' | 'unisex';

export type ProductTypeSlug =
  | 'hoodies'
  | 't-shirts'
  | 'jeans'
  | 'jackets'
  | 'accessories';

export type SortOption =
  | 'featured'
  | 'price-asc'
  | 'price-desc'
  | 'discount-desc'
  | 'newest';

export type PageView =
  | 'home'
  | 'shop'
  | 'collections'
  | 'product'
  | 'checkout'
  | 'contact';

export type InfoModalType =
  | 'about'
  | 'faqs'
  | 'shipping'
  | 'returns'
  | 'size-guide'
  | null;

export interface ImageCrop {
  src: string;
  objectPosition: string;
  scale?: number;
  transformOrigin?: string;
}

export interface ColorOption {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  audience: AudienceSlug;
  type: ProductTypeSlug;
  categoryLabel: string;
  originalPrice: number;
  price: number;
  isNewArrival: boolean;
  isFeatured: boolean;
  isSustainable?: boolean;
  isOffer?: boolean;
  tag?: string;
  description: string;
  fabric: string;
  fit: string;
  care: string[];
  sizes: string[];
  colors: ColorOption[];
  primaryImage: ImageCrop;
  lookbookImage: string;
  rating: number;
  reviewCount: number;
  stockCount: number;
}

export interface CategoryItem {
  slug: Exclude<CategorySlug, 'all' | 'new-arrivals' | 'offers'>;
  label: string;
  subtitle: string;
  image: ImageCrop;
}

export interface PromoBanner {
  id: string;
  kicker: string;
  title: string;
  description: string;
  ctaLabel: string;
  targetCategory: CategorySlug;
  image: ImageCrop;
  tone: 'light' | 'dark' | 'sand';
}

export interface CartItem {
  productId: string;
  size: string;
  color: string;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
}

export type PaymentMethod = 'cod' | 'bank-transfer';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    image: ImageCrop;
    size: string;
    color: string;
    quantity: number;
    unitPrice: number;
  }>;
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  customer: CustomerInfo;
  status: string;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}
