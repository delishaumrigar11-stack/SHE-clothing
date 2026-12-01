import React, { useState } from 'react';
import { Category, PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId, category?: Category) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [socialFeedback, setSocialFeedback] = useState<string | null>(null);

  const handleSocialClick = (network: string) => {
    setSocialFeedback(`Visiting @sheclothing.in on ${network}`);
    window.setTimeout(() => setSocialFeedback(null), 3000);
  };

  return (
    <footer className="border-t border-[#E6DDD4] bg-[#F2EAE1] text-[#231F1E]">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#231F1E]">
              SHE Clothing
            </h2>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#6B524B]">
              Style Your Way. Be Your Own SHE. Thoughtfully tailored womenswear crafted for modern
              comfort, effortless drape, and everyday confidence across India.
            </p>
            <p className="mt-4 text-xs text-[#6B524B]">
              14 Linking Road, Bandra West, Mumbai 400050
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#231F1E]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B524B]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="hover:text-[#231F1E] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', 'All')}
                  className="hover:text-[#231F1E] transition-colors"
                >
                  Shop Collection
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#231F1E] transition-colors"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('wishlist')}
                  className="hover:text-[#231F1E] transition-colors"
                >
                  Wishlist
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-[#231F1E] transition-colors"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#231F1E]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B524B]">
              {(['Dresses', 'Co-ord Sets', 'Tops & Blouses', 'Tailored Blazers', 'Loungewear'] as const).map(
                (cat) => (
                  <li key={cat}>
                    <button
                      type="button"
                      onClick={() => onNavigate('shop', cat)}
                      className="hover:text-[#231F1E] transition-colors"
                    >
                      {cat}
                    </button>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-[0.12em] uppercase text-[#231F1E]">
              Connect
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#6B524B]">
              <li>
                <a
                  href="mailto:care@sheclothing.in"
                  className="hover:text-[#231F1E] transition-colors"
                >
                  care@sheclothing.in
                </a>
              </li>
              <li>
                <a
                  href="tel:+912248903210"
                  className="tabular-nums hover:text-[#231F1E] transition-colors"
                >
                  +91 22 4890 3210
                </a>
              </li>
              <li className="pt-2">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  {[
                    { name: 'Instagram', url: 'https://www.instagram.com/' },
                    { name: 'Pinterest', url: 'https://www.pinterest.com/' },
                    { name: 'Facebook', url: 'https://www.facebook.com/' },
                    { name: 'YouTube', url: 'https://www.youtube.com/' },
                  ].map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => handleSocialClick(social.name)}
                      className="text-xs font-medium text-[#231F1E] underline decoration-[#8E5451]/40 underline-offset-4 hover:decoration-[#8E5451]"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
                {socialFeedback && (
                  <p className="mt-2 text-xs text-[#8E5451]">{socialFeedback}</p>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#E6DDD4] pt-6 text-xs text-[#6B524B] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} SHE Clothing India. All rights reserved.</p>
          <p>Complimentary shipping on orders above ₹2,999 · 7-day easy exchanges</p>
        </div>
      </div>
    </footer>
  );
};
