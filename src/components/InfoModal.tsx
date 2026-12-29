import React from 'react';
import { X } from 'lucide-react';
import { BRAND_INFO, FAQS } from '../data/brand';
import { useStore } from '../context/StoreContext';

export const InfoModal: React.FC = () => {
  const { activeInfoModal, setActiveInfoModal } = useStore();

  if (!activeInfoModal) return null;

  const close = () => setActiveInfoModal(null);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true">
      <div className="fixed inset-0 bg-[#111110]/50 animate-fade-in" onClick={close} />

      <div className="relative z-10 max-h-[85vh] w-full max-w-2xl overflow-y-auto border border-[#E5DED3] bg-[#FAF9F6] p-6 shadow-2xl sm:p-9 animate-slide-up">
        <button
          type="button"
          onClick={close}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center text-[#111110] hover:bg-[#EDE6DA] cursor-pointer"
        >
          <X className="h-5 w-5" strokeWidth={1.6} />
        </button>

        {activeInfoModal === 'about' && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A7E70]">Our House</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#111110]">About OUTFITTERS</h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A4239]">
              OUTFITTERS creates refined modern wardrobes grounded in black, white, and warm neutral tones.
              Every silhouette balances tailored structure with natural heavyweight textiles designed to endure beyond fleeting seasonal trends.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#4A4239]">
              From brushed 460 GSM cotton fleece and raw indigo selvedge denim to sculpted camel wool coats and full-grain leather accessories, our pieces are produced in focused seasonal editions with accessible direct-to-client service.
            </p>
            <p className="mt-5 border-t border-[#E5DED3] pt-4 text-xs text-[#6E6255]">
              Direct Concierge: <strong className="text-[#111110] tabular-nums">{BRAND_INFO.phoneDisplay}</strong> · {BRAND_INFO.studioAddress}
            </p>
          </div>
        )}

        {activeInfoModal === 'faqs' && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A7E70]">Client Care</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#111110]">Frequently Asked Questions</h2>
            <dl className="mt-6 space-y-5 divide-y divide-[#E5DED3]">
              {FAQS.map((item) => (
                <div key={item.q} className="pt-4 first:pt-0">
                  <dt className="text-sm font-semibold text-[#111110]">{item.q}</dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#52493F]">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {activeInfoModal === 'shipping' && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A7E70]">Delivery</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#111110]">Shipping Policy</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#4A4239]">
              <li><strong className="text-[#111110]">Complimentary Shipping:</strong> Automatically applied to all orders of Rs. 12,000 or more nationwide.</li>
              <li><strong className="text-[#111110]">Standard Rate:</strong> Flat Rs. 350 delivery charge on orders under Rs. 12,000.</li>
              <li><strong className="text-[#111110]">Dispatch Timeline:</strong> Orders confirmed before 4:00 PM PKT ship the same business day.</li>
              <li><strong className="text-[#111110]">Delivery Window:</strong> 2–3 business days in major cities (Lahore, Karachi, Islamabad) and 3–5 business days nationwide.</li>
              <li><strong className="text-[#111110]">Cash on Delivery:</strong> Available across Pakistan with sealed parcel verification.</li>
            </ul>
          </div>
        )}

        {activeInfoModal === 'returns' && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A7E70]">Guarantee</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#111110]">Return & Exchange Policy</h2>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-[#4A4239]">
              <li><strong className="text-[#111110]">14-Day Window:</strong> Unworn items with original hangtags and packaging may be exchanged or returned within 14 days of delivery.</li>
              <li><strong className="text-[#111110]">Easy Initiation:</strong> Message us your order number on WhatsApp or call <strong className="tabular-nums text-[#111110]">{BRAND_INFO.phoneDisplay}</strong>.</li>
              <li><strong className="text-[#111110]">Size Exchanges:</strong> Complimentary first size exchange on full-price apparel subject to stock availability.</li>
              <li><strong className="text-[#111110]">Refund Processing:</strong> Approved returns are refunded via bank transfer within 5 business days of inspection.</li>
            </ul>
          </div>
        )}

        {activeInfoModal === 'size-guide' && (
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[#8A7E70]">Fit Reference</p>
            <h2 className="mt-2 font-serif text-3xl font-medium text-[#111110]">Size Guide</h2>
            <p className="mt-2 text-xs text-[#6E6255]">All measurements are in inches. Most styles carry a modern relaxed drape.</p>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs tabular-nums">
                <thead>
                  <tr className="border-b border-[#111110] text-[#111110]">
                    <th className="py-2.5 pr-4 font-semibold">Size</th>
                    <th className="py-2.5 pr-4 font-semibold">Chest</th>
                    <th className="py-2.5 pr-4 font-semibold">Waist</th>
                    <th className="py-2.5 pr-4 font-semibold">Shoulder</th>
                    <th className="py-2.5 font-semibold">Length</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5DED3] text-[#4A4239]">
                  <tr><td className="py-2.5 font-medium text-[#111110]">XS</td><td>35–37</td><td>28–30</td><td>17.0</td><td>26.5</td></tr>
                  <tr><td className="py-2.5 font-medium text-[#111110]">S</td><td>37–39</td><td>30–32</td><td>17.8</td><td>27.5</td></tr>
                  <tr><td className="py-2.5 font-medium text-[#111110]">M</td><td>39–41</td><td>32–34</td><td>18.5</td><td>28.5</td></tr>
                  <tr><td className="py-2.5 font-medium text-[#111110]">L</td><td>41–43</td><td>34–36</td><td>19.3</td><td>29.5</td></tr>
                  <tr><td className="py-2.5 font-medium text-[#111110]">XL</td><td>43–46</td><td>36–39</td><td>20.0</td><td>30.5</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-5 text-xs text-[#6E6255]">
              Unsure about your fit? Message your height and weight on WhatsApp at{' '}
              <a href={BRAND_INFO.whatsappHref} target="_blank" rel="noopener noreferrer" className="font-medium text-[#111110] underline">
                {BRAND_INFO.phoneDisplay}
              </a>.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
