import React from 'react';
import { Lock, Mail, MapPin, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface FooterProps {
  onOpenAdmin: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdmin }) => {
  const { data } = useSiteData();
  const brandInfo = data.brandInfo;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#14211C]/10 bg-[#14211C] pb-24 pt-14 text-[#FAF8F4] lg:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F4C3A] text-[#DFB56C]">
                <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path
                    d="M8 9.5H24L8 22.5H24"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <span className="font-display block text-2xl font-semibold text-white">
                  {brandInfo.name}
                </span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-[#DFB56C]">
                  Events & Experiences
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#FAF8F4]/75">
              All-in-one event planning, architectural decor, AV production, and guest hospitality rooted in {brandInfo.city}—serving celebratory & corporate clients across {brandInfo.state}.
            </p>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB56C]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#FAF8F4]/80">
              <li>
                <a href="#services" className="hover:text-white transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#portfolio" className="hover:text-white transition-colors">
                  Portfolio
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-white transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#inquire" className="hover:text-white transition-colors">
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB56C]">
              Service Areas
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-3 gap-y-2 text-sm text-[#FAF8F4]/80">
              {brandInfo.serviceAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#DFB56C]">
              {brandInfo.city.split(',')[0]} Studio
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF8F4]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#DFB56C]" />
                <span>{brandInfo.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#DFB56C]" />
                <a href={brandInfo.phoneHref} className="hover:text-white">
                  {brandInfo.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#DFB56C]" />
                <a href={`mailto:${brandInfo.email}`} className="hover:text-white">
                  {brandInfo.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[#FAF8F4]/60 sm:flex-row">
          <p>
            © {currentYear} {brandInfo.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span>Crafted in {brandInfo.city} • {brandInfo.state}</span>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-[#FAF8F4]/80 transition-colors hover:border-[#DFB56C]/50 hover:text-[#DFB56C]"
            >
              <Lock className="h-3 w-3" />
              <span>Admin Portal</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
