import React, { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

interface NavbarProps {
  onBookClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onBookClick }) => {
  const { data } = useSiteData();
  const brandInfo = data.brandInfo;
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 18);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const whatsappDirect = `https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${brandInfo.name} team, I would like to inquire about planning an upcoming event.`
  )}`;

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DFD3] shadow-[0_4px_24px_-12px_rgba(20,33,28,0.12)]'
          : 'bg-[#FAF8F4]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <a
          href="#top"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] rounded-lg"
          aria-label="Zynora Events Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F4C3A] text-[#DFB56C] shadow-sm transition-transform duration-300 group-hover:scale-105">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 9.5H24L8 22.5H24"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <div className="leading-tight">
            <span className="font-display block text-2xl font-semibold tracking-tight text-[#14211C]">
              {brandInfo.name}
            </span>
            <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#4E5D57]">
              {brandInfo.city.split(',')[0]} • {brandInfo.state}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#374640] transition-colors hover:text-[#0F4C3A] focus:outline-none focus-visible:underline"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Right CTAs */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={brandInfo.phoneHref}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E5DFD3] bg-white px-3.5 py-2 text-xs font-semibold text-[#14211C] transition-colors hover:border-[#0F4C3A]/40 hover:bg-[#E9F1ED]/50"
            aria-label={`Call ${brandInfo.name} at ${brandInfo.phoneDisplay}`}
          >
            <Phone className="h-3.5 w-3.5 text-[#0F4C3A]" />
            <span>{brandInfo.phoneDisplay}</span>
          </a>
          <button
            type="button"
            onClick={onBookClick}
            className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#0F4C3A] px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] shadow-sm transition-all duration-200 hover:bg-[#0A382B] hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] focus-visible:ring-offset-2"
          >
            Book an Event
          </button>
        </div>

        {/* Mobile Quick Triggers + Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#E9F1ED] text-[#0F4C3A] transition-colors hover:bg-[#0F4C3A] hover:text-white"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <a
            href={brandInfo.phoneHref}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#14211C]"
            aria-label={`Call ${brandInfo.name}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E5DFD3] bg-white text-[#14211C]"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-[#E5DFD3] bg-[#FAF8F4] px-4 pb-5 pt-3 lg:hidden"
        >
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#14211C] transition-colors hover:bg-[#E9F1ED]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#E5DFD3] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full cursor-pointer rounded-full bg-[#0F4C3A] px-5 py-3 text-center text-sm font-semibold text-[#FAF8F4]"
            >
              Get a Custom Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
