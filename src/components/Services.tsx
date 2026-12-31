import React from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { EventCategory } from '../data/zynoraData';

interface ServicesProps {
  selectedService?: EventCategory;
  onInquireService: (category: EventCategory) => void;
}

export const Services: React.FC<ServicesProps> = ({
  selectedService,
  onInquireService,
}) => {
  const { data } = useSiteData();
  const services = data.services;
  return (
    <section
      id="services"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6923A]">
              Core Capabilities
            </p>
            <h2
              id="services-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#14211C] sm:text-4xl lg:text-[2.75rem]"
            >
              Every Occasion. One Accountable Team.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#4E5D57] sm:text-base">
            From traditional Kerala ceremonies to high-rigging live concerts, choose a turnkey package or modular support tailored to your venue.
          </p>
        </div>

        {/* 4 Service Cards */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:gap-8">
          {services.map((service) => {
            const isHighlighted = selectedService === service.title;
            return (
              <article
                key={service.id}
                className={`group flex flex-col overflow-hidden rounded-3xl border bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                  isHighlighted
                    ? 'border-[#0F4C3A] ring-2 ring-[#0F4C3A]/15 shadow-md'
                    : 'border-[#E5DFD3] shadow-xs'
                }`}
              >
                <div className="relative h-56 overflow-hidden bg-[#14211C] sm:h-64">
                  <img
                    src={service.image}
                    alt={service.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14211C]/75 via-[#14211C]/10 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#FAF8F4]/95 px-3 py-1 text-xs font-semibold text-[#14211C] backdrop-blur-sm">
                      {service.typicalScale}
                    </span>
                    <span className="text-xs font-medium tracking-wide text-[#DFB56C]">
                      {service.shortLabel}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-2xl font-semibold text-[#14211C] sm:text-[1.7rem]">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                    {service.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4E5D57]">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-[#E5DFD3] pt-4">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#2A3933]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F4C3A]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#0F4C3A] bg-[#E9F1ED]/60 px-5 py-2.5 text-sm font-semibold text-[#0F4C3A] transition-all duration-200 hover:bg-[#0F4C3A] hover:text-[#FAF8F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A]"
                    >
                      <span>Inquire About This</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
