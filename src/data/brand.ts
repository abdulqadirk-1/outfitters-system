export const BRAND_INFO = {
  name: 'OUTFITTERS',
  tagline: 'Style Beyond Trends',
  subtitle: 'Discover Your Style. Define Your Identity.',
  phoneDisplay: '03211218315',
  phoneHref: 'tel:+923211218315',
  whatsappNumber: '+923211218315',
  whatsappHref: 'https://wa.me/923211218315?text=Hello%20OUTFITTERS%2C%20I%20would%20like%20assistance%20with%20an%20order.',
  // Update these two handles to your live social usernames anytime.
  instagramHandle: '@outfitters.studio',
  instagramHref: 'https://www.instagram.com/outfitters.studio/',
  tiktokHandle: '@outfitters.studio',
  tiktokHref: 'https://www.tiktok.com/@outfitters.studio',
  email: 'concierge@outfitters-studio.com',
  hours: 'Monday – Saturday · 10:00 AM – 9:00 PM PKT',
  studioAddress: 'Flagship Studio, Gulberg III, Lahore, Pakistan',
  freeShippingThreshold: 12000,
  standardShippingFee: 350,
  currencyPrefix: 'Rs.',
};

export function formatPrice(amount: number): string {
  return `${BRAND_INFO.currencyPrefix} ${amount.toLocaleString('en-PK')}`;
}

export const FAQS = [
  {
    q: 'How does Cash on Delivery (COD) work?',
    a: 'Select Cash on Delivery at checkout and pay the exact order total in cash to our courier upon arrival. Every parcel arrives sealed with an itemized receipt.',
  },
  {
    q: 'How long does nationwide delivery take?',
    a: 'Orders placed before 4:00 PM PKT dispatch the same business day. Major cities receive delivery within 2–3 working days; other regions take 3–5 working days.',
  },
  {
    q: 'Can I exchange a size or return an item?',
    a: 'Yes. Unworn garments with original tags attached can be exchanged or returned within 14 days of delivery. Contact us on WhatsApp at 03211218315 to arrange pickup.',
  },
  {
    q: 'Is shipping free?',
    a: 'All orders of Rs. 12,000 or more qualify for complimentary standard shipping nationwide. Orders below Rs. 12,000 carry a flat Rs. 350 shipping fee.',
  },
  {
    q: 'How do I choose the right size?',
    a: 'Most OUTFITTERS silhouettes feature a modern relaxed cut. Use our Size Guide on any product page or message your height and fit preference on WhatsApp for tailored advice.',
  },
];
