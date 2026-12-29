import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Check,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Truck,
} from 'lucide-react';
import { ASSETS, CATEGORIES, PRODUCTS, PROMO_BANNERS } from '../data/products';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';
import { ProductCard } from './ProductCard';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Award,
    title: 'Premium Quality',
    description: 'Fine Italian wool blends, combed organic cotton, and tailored finishing.',
  },
  {
    icon: Sparkles,
    title: 'Latest Fashion',
    description: 'Seasonal capsules crafted around quiet luxury silhouettes and timeless palettes.',
  },
  {
    icon: Truck,
    title: 'Fast Delivery',
    description: 'Same-day dispatch nationwide with free shipping over Rs. 12,000.',
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    description: 'Simple 14-day exchanges and hassle-free returns across Pakistan.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure Shopping',
    description: 'Verified Cash on Delivery and sealed packaging for complete peace of mind.',
  },
  {
    icon: Headphones,
    title: 'Customer Support',
    description: `Dedicated styling and order help on WhatsApp & phone at ${BRAND_INFO.phoneDisplay}.`,
  },
];

export const HomePage: React.FC = () => {
  const { navigateTo, openCategory, subscribeNewsletter } = useStore();
  const [email, setEmail] = useState('');
  const [newsletterFeedback, setNewsletterFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const newArrivals = PRODUCTS.slice(0, 12);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setNewsletterFeedback(res);
    if (res.ok) setEmail('');
  };

  return (
    <div className="bg-[#FAF9F6]">
      {/* 1. HERO SECTION */}
      <section className="relative w-full overflow-hidden bg-[#EDE6DA]">
        <div className="relative mx-auto min-h-[540px] max-w-[1440px] lg:min-h-[680px]">
          {/* Background campaign image */}
          <img
            src={ASSETS.hero}
            alt="OUTFITTERS luxury fashion campaign featuring male and female models in beige and black outerwear"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-[72%_25%] lg:object-[64%_22%]"
          />

          {/* Soft alabaster editorial scrim on left for guaranteed high contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#FAF9F6]/94 via-[#FAF9F6]/72 to-[#FAF9F6]/10 sm:from-[#FAF9F6]/90 sm:via-[#FAF9F6]/55 sm:to-transparent"
            aria-hidden="true"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#FAF9F6]/65 to-transparent lg:hidden"
            aria-hidden="true"
          />

          {/* Hero Copy & CTAs */}
          <div className="relative z-10 flex min-h-[540px] flex-col justify-center px-5 py-16 sm:px-8 lg:min-h-[680px] lg:max-w-[660px] lg:px-14">
            <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#5C5145]">
              Autumn / Winter Collection
            </p>
            <h1 className="mt-4 font-serif text-[clamp(2.75rem,5.4vw,4.75rem)] font-medium leading-[1.04] tracking-tight text-[#111110]">
              STYLE BEYOND TRENDS
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#3E3730] sm:text-[17px]">
              Discover Your Style. Define Your Identity.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => openCategory('men')}
                className="inline-flex h-12 items-center justify-center bg-[#111110] px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] whitespace-nowrap cursor-pointer"
              >
                Shop Men
              </button>
              <button
                type="button"
                onClick={() => openCategory('women')}
                className="inline-flex h-12 items-center justify-center border border-[#111110] bg-[#FAF9F6]/85 px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#FAF9F6] whitespace-nowrap cursor-pointer"
              >
                Shop Women
              </button>
              <button
                type="button"
                onClick={() => navigateTo('collections')}
                className="inline-flex h-12 items-center gap-2 px-3 text-xs font-medium tracking-[0.12em] uppercase text-[#111110] underline underline-offset-8 decoration-[#8C775E] transition-colors hover:decoration-[#111110] whitespace-nowrap cursor-pointer"
              >
                Explore Collections
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CIRCULAR PRODUCT CATEGORIES */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6E6255]">
              Curated Wardrobe
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#111110] sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <button
            type="button"
            onClick={() => openCategory('all')}
            className="inline-flex items-center gap-1.5 self-start text-xs font-medium tracking-[0.12em] uppercase text-[#111110] hover:underline underline-offset-4 cursor-pointer sm:self-auto"
          >
            View All Styles
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:mt-12 lg:grid-cols-8 lg:gap-x-5">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => openCategory(category.slug)}
              className="group flex flex-col items-center text-center cursor-pointer focus-visible:outline-2 focus-visible:outline-[#111110]"
            >
              <div className="relative h-28 w-28 overflow-hidden rounded-full border border-[#E5DED3] bg-[#F4EFE7] p-1 transition-all duration-300 group-hover:border-[#111110] sm:h-32 sm:w-32 lg:h-[116px] lg:w-[116px] xl:h-32 xl:w-32">
                <EditorialImage
                  image={category.image}
                  alt={`${category.label} collection`}
                  className="h-full w-full rounded-full"
                  imgClassName="group-hover:brightness-[0.95]"
                />
              </div>
              <span className="mt-3.5 text-sm font-medium text-[#111110] transition-colors group-hover:underline underline-offset-4">
                {category.label}
              </span>
              <span className="mt-0.5 text-[11px] text-[#6E6255] line-clamp-1">
                {category.subtitle}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. NEW ARRIVALS */}
      <section className="border-t border-[#E5DED3]/80 bg-[#FFFFFF] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6E6255]">
                Just Released · 12 Signature Pieces
              </p>
              <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#111110] sm:text-4xl">
                New Arrivals
              </h2>
            </div>
            <button
              type="button"
              onClick={() => openCategory('new-arrivals')}
              className="inline-flex h-10 items-center gap-2 self-start border border-[#111110] px-5 text-xs font-medium tracking-[0.12em] uppercase text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#FAF9F6] cursor-pointer sm:self-auto"
            >
              Browse Full Catalog
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:mt-12 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-7">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. THREE PROMOTIONAL BANNERS */}
      <section className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PROMO_BANNERS.map((banner) => {
            const isDark = banner.tone === 'dark';
            return (
              <article
                key={banner.id}
                onClick={() => openCategory(banner.targetCategory)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openCategory(banner.targetCategory);
                  }
                }}
                className={`group relative flex min-h-[380px] cursor-pointer flex-col justify-end overflow-hidden p-8 transition-transform duration-300 hover:-translate-y-0.5 sm:min-h-[420px] ${
                  isDark ? 'bg-[#111110] text-[#FAF9F6]' : 'bg-[#EDE6DA] text-[#111110]'
                }`}
              >
                <div className="absolute inset-0">
                  <EditorialImage
                    image={banner.image}
                    alt={banner.title}
                    className="h-full w-full"
                    imgClassName="opacity-85 group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <div
                    className={`absolute inset-0 ${
                      isDark
                        ? 'bg-gradient-to-t from-[#111110]/92 via-[#111110]/50 to-[#111110]/15'
                        : 'bg-gradient-to-t from-[#FAF9F6]/94 via-[#FAF9F6]/52 to-transparent'
                    }`}
                  />
                </div>

                <div className="relative z-10">
                  <p
                    className={`text-[11px] font-medium tracking-[0.2em] uppercase ${
                      isDark ? 'text-[#DFD5C6]' : 'text-[#5C5145]'
                    }`}
                  >
                    {banner.kicker}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-medium leading-tight sm:text-[34px]">
                    {banner.title}
                  </h3>
                  <p
                    className={`mt-2.5 max-w-xs text-sm leading-relaxed ${
                      isDark ? 'text-[#E8E2D8]' : 'text-[#3C352E]'
                    }`}
                  >
                    {banner.description}
                  </p>
                  <span
                    className={`mt-5 inline-flex items-center gap-2 text-xs font-medium tracking-[0.14em] uppercase underline underline-offset-8 ${
                      isDark ? 'text-[#FAF9F6] decoration-[#C9B9A3]' : 'text-[#111110] decoration-[#111110]'
                    }`}
                  >
                    {banner.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.7} />
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. WHY CHOOSE US */}
      <section className="border-t border-[#E5DED3] bg-[#F4EFE7] py-14 lg:py-20">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6E6255]">
              The OUTFITTERS Promise
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#111110] sm:text-4xl">
              Why Choose Us?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="flex flex-col border-t border-[#D8CEC0] pt-6"
              >
                <Icon className="h-6 w-6 text-[#111110]" strokeWidth={1.4} />
                <h3 className="mt-4 text-base font-semibold text-[#111110]">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#52493F]">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. NEWSLETTER */}
      <section className="border-t border-[#E5DED3] bg-[#FAF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6E6255]">
            Private Releases & Invitations
          </p>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#111110] sm:text-5xl">
            Join Our Fashion Community
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#52493F] sm:text-base">
            Receive early access to seasonal drops, archival offers, and minimalist styling notes.
          </p>

          <form onSubmit={handleSubscribe} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="h-12 flex-1 border border-[#D4C9BA] bg-[#FFFFFF] px-4 text-sm text-[#111110] placeholder:text-[#8A7E70] focus:border-[#111110] focus:outline-none"
            />
            <button
              type="submit"
              className="h-12 bg-[#111110] px-8 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] whitespace-nowrap cursor-pointer"
            >
              Subscribe
            </button>
          </form>

          {newsletterFeedback && (
            <p
              className={`mt-4 inline-flex items-center gap-1.5 text-sm ${
                newsletterFeedback.ok ? 'text-[#2B4A38]' : 'text-[#8C2F2F]'
              }`}
            >
              {newsletterFeedback.ok && <Check className="h-4 w-4" />}
              {newsletterFeedback.message}
            </p>
          )}
        </div>
      </section>
    </div>
  );
};
