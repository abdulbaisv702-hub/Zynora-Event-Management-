import React from 'react';
import { Quote, Star } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export const Testimonials: React.FC = () => {
  const { data } = useSiteData();
  return (
    <section
      id="testimonials"
      className="scroll-mt-20 border-t border-[#E5DFD3] bg-[#F2EDE3]/45 py-16 sm:py-20 lg:py-24"
      aria-labelledby="testimonials-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6923A]">
              Client Stories
            </p>
            <h2
              id="testimonials-heading"
              className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#14211C] sm:text-4xl lg:text-[2.75rem]"
            >
              Trusted by Hosts, Families & Organizations
            </h2>
          </div>
          <p className="text-sm text-[#4E5D57]">
            Verified feedback from events across Manjeri, Kottakkal & Perinthalmanna
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {data.testimonials.map((review) => (
            <figure
              key={review.id}
              className="flex flex-col justify-between rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs transition-all duration-300 hover:shadow-md sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1 text-[#C6923A]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#C6923A] text-[#C6923A]"
                      />
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-[#E5DFD3]" aria-hidden="true" />
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-[#2A3933] sm:text-[0.95rem]">
                  “{review.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-[#E5DFD3] pt-4">
                <p className="font-display text-xl font-semibold text-[#14211C]">
                  {review.name}
                </p>
                <p className="text-xs text-[#4E5D57]">
                  {review.roleOrRelation} • {review.location}
                </p>
                <span className="mt-2 inline-block rounded-full bg-[#E9F1ED] px-3 py-1 text-[11px] font-semibold text-[#0F4C3A]">
                  {review.eventType}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
};
