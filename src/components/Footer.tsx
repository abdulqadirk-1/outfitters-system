import React from 'react';
import { Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';

export const Footer: React.FC = () => {
  const { navigateTo, openCategory, setActiveInfoModal } = useStore();

  return (
    <footer className="bg-[#111110] text-[#E6E0D6]">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className="font-serif text-3xl font-semibold tracking-[0.2em] text-[#FAF9F6] cursor-pointer"
            >
              {BRAND_INFO.name}
            </button>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#B9AFA0]">
              {BRAND_INFO.subtitle} Architectural silhouettes in black, white, and warm neutral tones designed to endure.
            </p>

            {/* Social Media Buttons */}
            <div className="mt-6 flex items-center gap-3">
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp OUTFITTERS"
                className="flex h-10 w-10 items-center justify-center border border-[#3B3630] text-[#FAF9F6] transition-colors hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#111110]"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND_INFO.instagramHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram OUTFITTERS"
                className="flex h-10 w-10 items-center justify-center border border-[#3B3630] text-[#FAF9F6] transition-colors hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#111110]"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND_INFO.tiktokHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok OUTFITTERS"
                className="flex h-10 w-10 items-center justify-center border border-[#3B3630] text-[#FAF9F6] transition-colors hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#111110]"
              >
                <TikTokIcon className="h-4 w-4" />
              </a>
              <a
                href={BRAND_INFO.phoneHref}
                aria-label={`Call ${BRAND_INFO.phoneDisplay}`}
                className="flex h-10 w-10 items-center justify-center border border-[#3B3630] text-[#FAF9F6] transition-colors hover:border-[#FAF9F6] hover:bg-[#FAF9F6] hover:text-[#111110]"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#FAF9F6]">
              Shop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B9AFA0]">
              <li>
                <button type="button" onClick={() => openCategory('men')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Men
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCategory('women')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Women
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCategory('kids')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Kids
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCategory('new-arrivals')} className="hover:text-[#FAF9F6] cursor-pointer">
                  New Arrivals
                </button>
              </li>
              <li>
                <button type="button" onClick={() => openCategory('offers')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Offers & Sale
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#FAF9F6]">
              Customer Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#B9AFA0]">
              <li>
                <button type="button" onClick={() => setActiveInfoModal('about')} className="hover:text-[#FAF9F6] cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoModal('faqs')} className="hover:text-[#FAF9F6] cursor-pointer">
                  FAQs
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoModal('shipping')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Shipping Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setActiveInfoModal('returns')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Return Policy
                </button>
              </li>
              <li>
                <button type="button" onClick={() => navigateTo('contact')} className="hover:text-[#FAF9F6] cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#FAF9F6]">
              Contact Information
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#B9AFA0]">
              <div>
                <p className="text-xs text-[#8E8477]">Phone & WhatsApp</p>
                <a
                  href={BRAND_INFO.phoneHref}
                  className="mt-0.5 block text-lg font-medium text-[#FAF9F6] tabular-nums hover:underline"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
              <p className="text-xs leading-relaxed">{BRAND_INFO.hours}</p>
              <p className="text-xs leading-relaxed">{BRAND_INFO.studioAddress}</p>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="block text-xs hover:text-[#FAF9F6] hover:underline"
              >
                {BRAND_INFO.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#292622] pt-8 text-xs text-[#8E8477] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {BRAND_INFO.name}. All rights reserved.</p>
          <p>Cash on Delivery · Nationwide Shipping · Easy 14-Day Returns</p>
        </div>
      </div>
    </footer>
  );
};
