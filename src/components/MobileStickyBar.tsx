import React from 'react';
import { CalendarCheck, MessageCircle, Phone } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface MobileStickyBarProps {
  onBookClick: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  onBookClick,
}) => {
  const { data } = useSiteData();
  const brandInfo = data.brandInfo;
  const whatsappUrl = `https://wa.me/${brandInfo.whatsappNumber}?text=${encodeURIComponent(
    `Hello ${brandInfo.name} team, I would like to discuss planning an event.`
  )}`;

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DFD3] bg-[#FAF8F4]/95 px-3 py-2.5 backdrop-blur-md lg:hidden"
      role="region"
      aria-label="Mobile quick actions"
    >
      <div className="mx-auto flex max-w-md items-center gap-2">
        <a
          href={brandInfo.phoneHref}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#D7CFC0] bg-white py-2.5 text-xs font-semibold text-[#14211C]"
        >
          <Phone className="h-3.5 w-3.5 text-[#0F4C3A]" />
          <span>Call</span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-[#E9F1ED] py-2.5 text-xs font-semibold text-[#0F4C3A]"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp</span>
        </a>
        <button
          type="button"
          onClick={onBookClick}
          className="inline-flex flex-[1.4] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#0F4C3A] py-2.5 text-xs font-semibold text-white shadow-sm"
        >
          <CalendarCheck className="h-3.5 w-3.5 text-[#DFB56C]" />
          <span>Get Quote</span>
        </button>
      </div>
    </div>
  );
};
