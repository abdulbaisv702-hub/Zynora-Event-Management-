import React from 'react';
import { Award, Clock, FileCheck2, Handshake } from 'lucide-react';
import { PROCESS_STEPS, TRUST_PILLARS } from '../data/zynoraData';

const PILLAR_ICONS = [Clock, Handshake, FileCheck2, Award];

export const ProcessAndTrust: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 py-16 sm:py-20 lg:py-24"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Process Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6923A]">
            How Zynora Works
          </p>
          <h2
            id="process-heading"
            className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#14211C] sm:text-4xl lg:text-[2.75rem]"
          >
            From First Vision to Final Encore
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#4E5D57] sm:text-base">
            Planning an event shouldn’t feel overwhelming. Our four-step production workflow keeps every detail transparent, timely, and stress-free.
          </p>
        </div>

        {/* 4-Step Process Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="relative flex flex-col rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-xs transition-all duration-300 hover:border-[#0F4C3A]/35 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-3xl font-bold text-[#C6923A]">
                  {item.step}
                </span>
                {idx < PROCESS_STEPS.length - 1 && (
                  <span
                    className="hidden h-px flex-1 bg-gradient-to-r from-[#E5DFD3] to-transparent ml-4 lg:block"
                    aria-hidden="true"
                  />
                )}
              </div>
              <h3 className="font-display mt-4 text-2xl font-semibold text-[#14211C]">
                {item.title}
              </h3>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#4E5D57]">
                {item.description}
              </p>
              <div className="mt-5 border-t border-[#E5DFD3] pt-3.5 text-xs font-semibold text-[#0F4C3A]">
                {item.deliverable}
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us / Trust Pillars */}
        <div className="mt-16 rounded-[2rem] border border-[#14211C]/10 bg-[#0F4C3A] p-6 text-[#FAF8F4] shadow-xl sm:p-10 lg:p-12">
          <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-8 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DFB56C]">
                The Zynora Promise
              </p>
              <h3 className="font-display mt-2 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Why Families & Brands Across Malappuram Trust Us
              </h3>
            </div>
            <p className="max-w-md text-sm text-[#FAF8F4]/80">
              We combine warm Malabar hospitality with strict production schedules, clear accounting, and seasoned on-site command.
            </p>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index % PILLAR_ICONS.length];
              return (
                <div
                  key={pillar.title}
                  className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-xs transition-colors hover:bg-white/[0.1]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFB56C]/20 text-[#DFB56C]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-semibold text-[#DFB56C]">
                      {pillar.metric}
                    </span>
                  </div>
                  <h4 className="font-display mt-4 text-xl font-semibold text-white">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-[#FAF8F4]/80">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
