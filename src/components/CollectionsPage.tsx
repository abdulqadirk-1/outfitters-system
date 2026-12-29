import React from 'react';
import { ArrowRight } from 'lucide-react';
import { ASSETS, PROMO_BANNERS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { EditorialImage } from './EditorialImage';
import { CategorySlug } from '../types/store';

interface CollectionStory {
  id: string;
  chapter: string;
  title: string;
  description: string;
  image: { src: string; objectPosition: string; scale?: number };
  category: CategorySlug;
  cta: string;
}

const STORIES: CollectionStory[] = [
  {
    id: 'men-edit',
    chapter: 'Edit 01',
    title: 'Menswear Architecture',
    description:
      'Matte wool bombers, structured field overshirts, and raw indigo selvedge denim designed to hold clean lines from morning commute to evening.',
    image: { src: ASSETS.men, objectPosition: '50% 22%' },
    category: 'men',
    cta: 'Shop Menswear',
  },
  {
    id: 'women-edit',
    chapter: 'Edit 02',
    title: 'Womenswear Tailoring',
    description:
      'Double-breasted camel wool coats, water-repellent sandstone trenches, and sculptural fine-rib layers in calm, tonal warmth.',
    image: { src: ASSETS.women, objectPosition: '50% 22%' },
    category: 'women',
    cta: 'Shop Womenswear',
  },
  {
    id: 'kids-edit',
    chapter: 'Edit 03',
    title: 'Junior Capsule',
    description:
      'Soft organic cotton fisherman knits and wide-wale corduroy shackets crafted with durability and effortless neutral styling.',
    image: { src: ASSETS.kids, objectPosition: '50% 25%' },
    category: 'kids',
    cta: 'Shop Kids',
  },
];

export const CollectionsPage: React.FC = () => {
  const { openCategory } = useStore();

  return (
    <div className="bg-[#FAF9F6]">
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-10 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#6E6255]">
            Seasonal Lookbook
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium text-[#111110] sm:text-6xl">
            Curated Collections
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-[#52493F] sm:text-base">
            Each OUTFITTERS capsule pairs enduring black, white, and warm beige tones with heavyweight natural fabrics for effortless wardrobe rotation.
          </p>
        </div>

        {/* Alternating Editorial Stories */}
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {STORIES.map((story, idx) => (
            <div
              key={story.id}
              className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12"
            >
              <div
                className={`aspect-[3/4] w-full overflow-hidden bg-[#EDE6DA] lg:col-span-6 lg:aspect-[4/5] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <EditorialImage
                  image={story.image}
                  alt={story.title}
                  className="h-full w-full"
                />
              </div>

              <div
                className={`flex flex-col justify-center lg:col-span-6 ${
                  idx % 2 === 1 ? 'lg:order-1 lg:pr-8' : 'lg:pl-8'
                }`}
              >
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#8A7E70]">
                  {story.chapter}
                </p>
                <h2 className="mt-3 font-serif text-3xl font-medium text-[#111110] sm:text-5xl">
                  {story.title}
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-[#52493F] sm:text-base">
                  {story.description}
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => openCategory(story.category)}
                    className="inline-flex h-12 items-center gap-2 bg-[#111110] px-7 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF9F6] transition-colors hover:bg-[#2E2B28] cursor-pointer"
                  >
                    {story.cta}
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Capsule Promo Strip */}
        <div className="mt-20 grid grid-cols-1 gap-6 border-t border-[#E5DED3] pt-16 md:grid-cols-3">
          {PROMO_BANNERS.map((banner) => (
            <button
              key={banner.id}
              type="button"
              onClick={() => openCategory(banner.targetCategory)}
              className="group border border-[#E5DED3] bg-[#FFFFFF] p-7 text-left transition-colors hover:border-[#111110] cursor-pointer"
            >
              <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A7E70]">
                {banner.kicker}
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[#111110]">
                {banner.title}
              </h3>
              <p className="mt-2 text-sm text-[#52493F]">{banner.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.12em] text-[#111110] group-hover:underline underline-offset-4">
                {banner.ctaLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
