import React, { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import {
  AVAILABLE_ASSET_IMAGES,
  PortfolioFilter,
  PortfolioItem,
} from '../../data/zynoraData';

const PORTFOLIO_CATEGORIES: Exclude<PortfolioFilter, 'All'>[] = [
  'Weddings',
  'Corporate',
  'Stage & Live',
  'Launches',
];

export const PortfolioTab: React.FC = () => {
  const { data, updatePortfolio } = useSiteData();
  const [drafts, setDrafts] = useState<PortfolioItem[]>(data.portfolio);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleField = <K extends keyof PortfolioItem>(
    index: number,
    key: K,
    value: PortfolioItem[K]
  ) => {
    setDrafts((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [key]: value } : item))
    );
  };

  const handleAddCaseStudy = () => {
    const defaultService = data.services[0]?.title ?? 'Weddings & Celebrations';
    const newItem: PortfolioItem = {
      id: `case-${Date.now()}`,
      title: 'New Signature Event',
      category: 'Weddings',
      serviceCategory: defaultService,
      location: 'Manjeri, Malappuram',
      theme: 'Emerald & Warm Gold',
      scale: '500 Guests',
      highlights: [
        'Custom architectural stage & lighting',
        'Dedicated family & VIP hospitality desk',
      ],
      outcome: 'Delivered ahead of schedule with zero guest bottlenecks.',
      image: '/images/hero-wedding.jpg',
      imageAlt: 'Zynora event showcase',
    };
    setDrafts((prev) => [newItem, ...prev]);
  };

  const handleDelete = (index: number) => {
    setDrafts((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    updatePortfolio(drafts);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#14211C] sm:text-3xl">
            Portfolio & Case Studies
          </h2>
          <p className="text-sm text-[#4E5D57]">
            Showcase recent weddings, corporate summits, live concerts, and launches.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleAddCaseStudy}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D1C3] bg-white px-4 py-2 text-xs font-semibold text-[#14211C] hover:border-[#0F4C3A]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Project</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0F4C3A] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0A382B]"
          >
            <Save className="h-4 w-4" />
            <span>{savedNotice ? 'Published!' : 'Save Portfolio'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {drafts.map((item, index) => (
          <div
            key={item.id}
            className="space-y-4 rounded-3xl border border-[#E5DFD3] bg-white p-5 shadow-2xs sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                Showcase #{index + 1}
              </span>
              <button
                type="button"
                onClick={() => handleDelete(index)}
                className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#B42318] hover:underline"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>Remove</span>
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Project Title
                </label>
                <input
                  type="text"
                  value={item.title}
                  onChange={(e) => handleField(index, 'title', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Filter Tab Category
                </label>
                <select
                  value={item.category}
                  onChange={(e) =>
                    handleField(
                      index,
                      'category',
                      e.target.value as Exclude<PortfolioFilter, 'All'>
                    )
                  }
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C]"
                >
                  {PORTFOLIO_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Linked Service Category
                </label>
                <select
                  value={item.serviceCategory}
                  onChange={(e) =>
                    handleField(index, 'serviceCategory', e.target.value)
                  }
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C]"
                >
                  {data.services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Location
                </label>
                <input
                  type="text"
                  value={item.location}
                  onChange={(e) => handleField(index, 'location', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C]"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Scale
                </label>
                <input
                  type="text"
                  value={item.scale}
                  onChange={(e) => handleField(index, 'scale', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Theme
                </label>
                <input
                  type="text"
                  value={item.theme}
                  onChange={(e) => handleField(index, 'theme', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Highlights (one per line)
                </label>
                <textarea
                  rows={3}
                  value={item.highlights.join('\n')}
                  onChange={(e) =>
                    handleField(
                      index,
                      'highlights',
                      e.target.value.split('\n').filter((l) => l.trim() !== '')
                    )
                  }
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#14211C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Client Outcome
                </label>
                <input
                  type="text"
                  value={item.outcome}
                  onChange={(e) => handleField(index, 'outcome', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Photo Asset / URL
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <select
                    aria-label="Choose built-in asset image"
                    value={
                      AVAILABLE_ASSET_IMAGES.some((img) => img.path === item.image)
                        ? item.image
                        : ''
                    }
                    onChange={(e) => {
                      if (e.target.value) handleField(index, 'image', e.target.value);
                    }}
                    className="rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#14211C]"
                  >
                    <option value="">Custom URL</option>
                    {AVAILABLE_ASSET_IMAGES.map((img) => (
                      <option key={img.path} value={img.path}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={item.image}
                    onChange={(e) => handleField(index, 'image', e.target.value)}
                    className="flex-1 rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#14211C]"
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
