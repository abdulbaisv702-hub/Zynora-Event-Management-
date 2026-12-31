import React from 'react';
import { ArrowRight, CalendarCheck, MapPin, Sparkles } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

interface HeroProps {
  onPlanEventClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPlanEventClick }) => {
  const { data } = useSiteData();
  const { heroContent } = data;
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-[#E5DFD3] bg-gradient-to-b from-[#FAF8F4] via-[#FAF8F4] to-[#F2EDE3]/60 pb-14 pt-8 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14"
    >
      {/* Subtle architectural ambient glow */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#0F4C3A]/[0.05] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-[#C6923A]/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="animate-fade-up lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5DFD3] bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F4C3A] shadow-2xs">
              <MapPin className="h-3.5 w-3.5 text-[#C6923A]" />
              <span>{heroContent.badgeText}</span>
            </div>

            <h1 className="font-display mt-5 text-4xl font-semibold leading-[1.08] tracking-tight text-[#14211C] sm:text-5xl lg:text-[3.75rem]">
              {heroContent.headlineStart}{' '}
              <span className="italic text-[#0F4C3A]">{heroContent.headlineHighlight}</span>{' '}
              {heroContent.headlineEnd}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4E5D57] sm:text-lg">
              {heroContent.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                onClick={onPlanEventClick}
                className="group inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[#0F4C3A] px-7 py-3.5 text-sm font-semibold text-[#FAF8F4] shadow-md transition-all duration-200 hover:bg-[#0A382B] hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F4C3A] focus-visible:ring-offset-2"
              >
                <span>Plan Your Event</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </button>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D7CFC0] bg-white px-7 py-3.5 text-sm font-semibold text-[#14211C] transition-colors hover:border-[#0F4C3A]/40 hover:bg-[#E9F1ED]/50"
              >
                <span>Explore Events</span>
              </a>
            </div>

            {/* Trust Metrics Strip */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#E5DFD3] pt-6 sm:gap-6">
              {heroContent.metrics.map((metric) => (
                <div key={metric.label}>
                  <dt className="font-display text-2xl font-bold text-[#0F4C3A] sm:text-3xl">
                    {metric.value}
                  </dt>
                  <dd className="mt-1 text-xs leading-snug text-[#4E5D57] sm:text-sm">
                    {metric.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Editorial Visual Collage */}
          <div className="animate-fade-up-delay-1 lg:col-span-6">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              {/* Main Feature Card */}
              <div className="group relative col-span-12 overflow-hidden rounded-3xl border border-[#E5DFD3] bg-[#14211C] shadow-lg sm:col-span-8">
                <img
                  src="/images/hero-wedding.jpg"
                  alt="Luxury Kerala wedding reception stage designed by Zynora in Manjeri"
                  className="h-72 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[360px]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#14211C]/85 via-[#14211C]/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#DFB56C]/90 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#14211C]">
                      <Sparkles className="h-3 w-3" />
                      Signature Production
                    </span>
                    <p className="font-display mt-1.5 text-xl font-semibold text-white sm:text-2xl">
                      Malabar Weddings & Courtyard Galas
                    </p>
                  </div>
                </div>
              </div>

              {/* Side Stacked Highlights */}
              <div className="col-span-12 grid grid-cols-2 gap-3 sm:col-span-4 sm:grid-cols-1 sm:gap-4">
                <div className="group relative overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#14211C] shadow-md">
                  <img
                    src="/images/corporate-summit.jpg"
                    alt="Corporate conference and summit stage production"
                    className="h-36 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[172px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14211C]/85 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                    Corporate Summits & AV
                  </p>
                </div>

                <div className="group relative overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#14211C] shadow-md">
                  <img
                    src="/images/stage-concert.jpg"
                    alt="Live entertainment stage show lighting and crowd"
                    className="h-36 w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[172px]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#14211C]/85 via-transparent to-transparent" />
                  <p className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                    Stage Shows & Live Nights
                  </p>
                </div>
              </div>

              {/* Bottom Wide Trust Pill Bar */}
              <div className="col-span-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5DFD3] bg-white px-4 py-3 shadow-xs">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9F1ED] text-[#0F4C3A]">
                    <CalendarCheck className="h-4 w-4" />
                  </span>
                  <div className="text-xs sm:text-sm">
                    <span className="font-semibold text-[#14211C]">{heroContent.availabilityHeadline}</span>
                    <span className="text-[#4E5D57]"> — {heroContent.availabilitySubtext}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onPlanEventClick}
                  className="cursor-pointer text-xs font-semibold text-[#0F4C3A] underline-offset-4 hover:underline"
                >
                  Check Date Availability →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
