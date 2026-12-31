import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';

export const FaqAccordion: React.FC = () => {
  const { data } = useSiteData();
  const faqs = data.faqs;
  const [openId, setOpenId] = useState<string>(faqs[0]?.id ?? '');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? '' : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-[#E5DFD3] bg-[#F2EDE3]/40 py-16 sm:py-20 lg:py-24"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6923A]">
            Questions & Clarity
          </p>
          <h2
            id="faq-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#14211C] sm:text-4xl lg:text-[2.75rem]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 text-sm text-[#4E5D57] sm:text-base">
            Everything you need to know about lead times, custom packages, and working with Zynora.
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `${faq.id}-panel`;
            const buttonId = `${faq.id}-button`;

            return (
              <div
                key={faq.id}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  isOpen ? 'border-[#0F4C3A]/40 shadow-sm' : 'border-[#E5DFD3]'
                }`}
              >
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggle(faq.id)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-base font-semibold text-[#14211C] transition-colors hover:bg-[#FAF8F4] sm:px-6 sm:py-5"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#0F4C3A] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="border-t border-[#E5DFD3]/70 px-5 pb-5 pt-3.5 text-sm leading-relaxed text-[#4E5D57] sm:px-6"
                >
                  {faq.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
