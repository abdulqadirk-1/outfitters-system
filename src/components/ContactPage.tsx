import React, { useState } from 'react';
import { Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { useStore } from '../context/StoreContext';
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from './Icons';

export const ContactPage: React.FC = () => {
  const { submitInquiry } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('Order & Sizing Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    submitInquiry({ name, email, phone, subject, message });
    setSent(true);
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
      <div className="max-w-2xl">
        <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6E6255]">
          Client Concierge
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-[#111110] sm:text-6xl">
          Contact Us
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#52493F] sm:text-base">
          Reach our styling and support team directly for sizing advice, order tracking, or exchanges.
        </p>
      </div>

      {/* Prominent Contact Number Banner */}
      <div className="mt-10 flex flex-col gap-5 border border-[#E5DED3] bg-[#F4EFE7] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6E6255]">
            Direct Contact Number
          </p>
          <a
            href={BRAND_INFO.phoneHref}
            className="mt-1 block font-serif text-3xl font-semibold tracking-wide text-[#111110] tabular-nums hover:underline sm:text-4xl"
          >
            {BRAND_INFO.phoneDisplay}
          </a>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={BRAND_INFO.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 bg-[#111110] px-6 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28]"
          >
            <WhatsAppIcon className="h-4 w-4" />
            WhatsApp Us
          </a>
          <a
            href={BRAND_INFO.phoneHref}
            className="inline-flex h-12 items-center gap-2 border border-[#111110] bg-[#FFFFFF] px-6 text-xs font-medium tracking-[0.14em] uppercase text-[#111110] transition-colors hover:bg-[#111110] hover:text-[#FAF9F6]"
          >
            <Phone className="h-4 w-4" strokeWidth={1.7} />
            Call Now
          </a>
        </div>
      </div>

      {/* Four Clickable Social Media Buttons */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <a
          href={BRAND_INFO.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between border border-[#E5DED3] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111110] hover:bg-[#111110] hover:text-[#FAF9F6]"
        >
          <WhatsAppIcon className="h-6 w-6 text-[#111110] group-hover:text-[#FAF9F6]" />
          <div className="mt-5">
            <h2 className="text-base font-semibold">WhatsApp</h2>
            <p className="mt-1 text-xs text-[#6E6255] group-hover:text-[#D8CEC0] tabular-nums">
              {BRAND_INFO.whatsappNumber}
            </p>
          </div>
        </a>

        <a
          href={BRAND_INFO.instagramHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between border border-[#E5DED3] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111110] hover:bg-[#111110] hover:text-[#FAF9F6]"
        >
          <InstagramIcon className="h-6 w-6 text-[#111110] group-hover:text-[#FAF9F6]" />
          <div className="mt-5">
            <h2 className="text-base font-semibold">Instagram</h2>
            <p className="mt-1 text-xs text-[#6E6255] group-hover:text-[#D8CEC0]">
              {BRAND_INFO.instagramHandle}
            </p>
          </div>
        </a>

        <a
          href={BRAND_INFO.tiktokHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex flex-col justify-between border border-[#E5DED3] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111110] hover:bg-[#111110] hover:text-[#FAF9F6]"
        >
          <TikTokIcon className="h-6 w-6 text-[#111110] group-hover:text-[#FAF9F6]" />
          <div className="mt-5">
            <h2 className="text-base font-semibold">TikTok</h2>
            <p className="mt-1 text-xs text-[#6E6255] group-hover:text-[#D8CEC0]">
              {BRAND_INFO.tiktokHandle}
            </p>
          </div>
        </a>

        <a
          href={BRAND_INFO.phoneHref}
          className="group flex flex-col justify-between border border-[#E5DED3] bg-[#FFFFFF] p-6 transition-colors hover:border-[#111110] hover:bg-[#111110] hover:text-[#FAF9F6]"
        >
          <Phone className="h-6 w-6 text-[#111110] group-hover:text-[#FAF9F6]" strokeWidth={1.6} />
          <div className="mt-5">
            <h2 className="text-base font-semibold">Call Us</h2>
            <p className="mt-1 text-xs text-[#6E6255] group-hover:text-[#D8CEC0] tabular-nums">
              {BRAND_INFO.phoneDisplay}
            </p>
          </div>
        </a>
      </div>

      {/* Contact Form & Studio Details */}
      <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5 space-y-6">
          <h2 className="font-serif text-3xl font-medium text-[#111110]">Studio Information</h2>
          <div className="space-y-4 text-sm text-[#52493F]">
            <div className="flex items-start gap-3 border-t border-[#E5DED3] pt-4">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#111110]" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-[#111110]">Flagship Studio</p>
                <p className="mt-0.5">{BRAND_INFO.studioAddress}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-t border-[#E5DED3] pt-4">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#111110]" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-[#111110]">Business Hours</p>
                <p className="mt-0.5">{BRAND_INFO.hours}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 border-t border-[#E5DED3] pt-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#111110]" strokeWidth={1.6} />
              <div>
                <p className="font-medium text-[#111110]">Email Concierge</p>
                <a href={`mailto:${BRAND_INFO.email}`} className="mt-0.5 block hover:underline">
                  {BRAND_INFO.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="border border-[#E5DED3] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-7"
        >
          <h2 className="font-serif text-2xl font-medium text-[#111110]">Send a Message</h2>

          {sent && (
            <div className="mt-4 flex items-center gap-2 border border-[#2B4A38]/25 bg-[#F2F6F3] px-4 py-3 text-sm text-[#2B4A38]">
              <Check className="h-4 w-4 shrink-0" />
              <span>Thank you — your message has been received. We will reply shortly.</span>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="c-name" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                Name *
              </label>
              <input
                id="c-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#111110] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-phone" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                Phone Number
              </label>
              <input
                id="c-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm tabular-nums focus:border-[#111110] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-email" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                Email Address
              </label>
              <input
                id="c-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3.5 text-sm focus:border-[#111110] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="c-subject" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                Subject
              </label>
              <select
                id="c-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="mt-1.5 h-11 w-full border border-[#D4C9BA] bg-[#FAF9F6] px-3 text-sm focus:border-[#111110] focus:outline-none"
              >
                <option>Order & Sizing Inquiry</option>
                <option>Returns & Exchanges</option>
                <option>Bulk / Styling Request</option>
                <option>General Feedback</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="c-message" className="block text-xs font-medium uppercase tracking-wider text-[#52493F]">
                Message *
              </label>
              <textarea
                id="c-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us how we can assist you..."
                className="mt-1.5 w-full border border-[#D4C9BA] bg-[#FAF9F6] p-3.5 text-sm focus:border-[#111110] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 h-12 bg-[#111110] px-8 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] cursor-pointer"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};
