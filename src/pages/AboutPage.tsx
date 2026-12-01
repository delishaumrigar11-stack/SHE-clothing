import React from 'react';
import { ArrowRight } from 'lucide-react';
import { HERO_CAMPAIGN_IMAGE } from '../data/products';
import { Category, PageId } from '../types';

interface AboutPageProps {
  onNavigate: (page: PageId, category?: Category) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Header Story Split */}
      <section className="border-b border-[#E6DDD4] bg-[#F2EAE1]">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#8E5451]">
              About SHE Clothing
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.5rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-[#231F1E] text-balance">
              Our Story
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#6B524B]">
              Born in Mumbai for modern women across India, SHE Clothing creates stylish,
              breathable, and thoughtfully tailored wardrobes that celebrate individuality without
              compromising everyday comfort.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#6B524B]">
              We started with a simple observation: women shouldn&apos;t have to choose between
              structured elegance and effortless wearability in warm climates. Every piece in our
              collection is cut in small batches from natural linens, combed cottons, and fluid
              modal knits.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-lg border border-[#E6DDD4] bg-[#E7DDD1]">
              <img
                src={HERO_CAMPAIGN_IMAGE}
                alt="SHE Clothing founders and editorial lookbook models in sunlit courtyard"
                referrerPolicy="no-referrer"
                className="aspect-[16/10] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Brand Background + Portrait */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[#E6DDD4] bg-[#F2EAE1]">
              <img
                src="/src/assets/images/product_mocha_blazer_set_1796151190985.jpg"
                alt="SHE Clothing tailored mocha blazer ensemble"
                referrerPolicy="no-referrer"
                className="aspect-[3/4] w-full object-cover object-center"
              />
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-7">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              Brand Background
            </p>
            <h2 className="mt-2 font-display text-3xl font-medium tracking-tight text-[#231F1E]">
              Designed for Real Mornings, Meetings, and Milestones
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#6B524B]">
              From studio mornings in Bengaluru to weekend brunches in Bandra or evening celebrations
              in Jaipur, our garments are built to transition gracefully through every hour of your
              day. We obsess over deep functional pockets, modest wrap snaps, and breathable inner
              cotton linings.
            </p>

            {/* Vision & Mission */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E6DDD4] pt-8 sm:grid-cols-2">
              <div className="rounded-lg border border-[#E6DDD4] bg-white p-6">
                <h3 className="font-display text-2xl font-medium text-[#231F1E]">Our Vision</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B524B]">
                  To become India&apos;s most trusted contemporary womenswear label—empowering women
                  aged 18 to 35 to express confidence, authenticity, and personal style every day.
                </p>
              </div>
              <div className="rounded-lg border border-[#E6DDD4] bg-white p-6">
                <h3 className="font-display text-2xl font-medium text-[#231F1E]">Our Mission</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B524B]">
                  To unite thoughtful Indian tailoring, honest natural fabrics, and accessible
                  pricing with a seamless digital shopping experience rooted in care and transparency.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Values */}
      <section className="border-t border-[#E6DDD4] bg-[#F2EAE1]/60">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8E5451]">
              What Guides Us
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium tracking-tight text-[#231F1E]">
              Three Pillars of the SHE Wardrobe
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="border-t border-[#231F1E]/15 pt-5">
              <h3 className="font-display text-xl font-semibold text-[#231F1E]">
                01. Breathable Natural Fibres
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B524B]">
                We prioritize European-flax linen, organic cotton poplin, Chanderi cotton-silk, and
                beechwood modal suited to Indian summers and monsoons.
              </p>
            </div>
            <div className="border-t border-[#231F1E]/15 pt-5">
              <h3 className="font-display text-xl font-semibold text-[#231F1E]">
                02. Inclusive Modern Fit
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B524B]">
                Patterned specifically around real proportions across XS to XL, with adjustable wrap
                waists, elasticated back panels, and generous hem allowances.
              </p>
            </div>
            <div className="border-t border-[#231F1E]/15 pt-5">
              <h3 className="font-display text-xl font-semibold text-[#231F1E]">
                03. Considered Longevity
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B524B]">
                Timeless dusty rose, soft beige, mocha, and charcoal palettes ensure every piece
                pairs effortlessly with garments you already own.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <button
              type="button"
              onClick={() => onNavigate('shop', 'All')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#231F1E] px-6 py-3 text-sm font-medium text-[#FAF7F4] transition-colors hover:bg-[#8E5451] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E5451]"
            >
              <span>Shop Our Collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
