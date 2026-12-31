import React, { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { AVAILABLE_ASSET_IMAGES, ServiceItem } from '../../data/zynoraData';

export const ServicesTab: React.FC = () => {
  const { data, updateServices } = useSiteData();
  const [drafts, setDrafts] = useState<ServiceItem[]>(data.services);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleField = <K extends keyof ServiceItem>(
    index: number,
    key: K,
    value: ServiceItem[K]
  ) => {
    setDrafts((prev) =>
      prev.map((item, i) => (i === index ? { ...item, [key]: value } : item))
    );
  };

  const handleAddService = () => {
    const newItem: ServiceItem = {
      id: `service-${Date.now()}`,
      title: 'New Event Service',
      shortLabel: 'Custom',
      tagline: 'Tailored Production & Hospitality',
      description: 'Describe what makes this offering special for Malappuram & Kerala clients.',
      highlights: ['Dedicated lead coordinator', 'Custom decor & lighting'],
      typicalScale: '100 – 500 Guests',
      image: '/images/hero-wedding.jpg',
      imageAlt: 'Zynora event production setup',
    };
    setDrafts((prev) => [...prev, newItem]);
  };

  const handleDelete = (index: number) => {
    setDrafts((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = () => {
    updateServices(drafts);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#14211C] sm:text-3xl">
            Core Services Manager
          </h2>
          <p className="text-sm text-[#4E5D57]">
            Update service titles, pricing scale tags, highlights, and photography shown on the homepage.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleAddService}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D1C3] bg-white px-4 py-2 text-xs font-semibold text-[#14211C] hover:border-[#0F4C3A]"
          >
            <Plus className="h-4 w-4" />
            <span>Add Service</span>
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0F4C3A] px-5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-[#0A382B]"
          >
            <Save className="h-4 w-4" />
            <span>{savedNotice ? 'Saved to Live Site!' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {drafts.map((service, index) => (
          <div
            key={service.id}
            className="space-y-4 rounded-3xl border border-[#E5DFD3] bg-white p-5 shadow-2xs sm:p-6"
          >
            <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                Service #{index + 1}
              </span>
              {drafts.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleDelete(index)}
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#B42318] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Service Title (also appears in Inquiry Dropdown)
                </label>
                <input
                  type="text"
                  value={service.title}
                  onChange={(e) => handleField(index, 'title', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Short Label
                </label>
                <input
                  type="text"
                  value={service.shortLabel}
                  onChange={(e) => handleField(index, 'shortLabel', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Typical Scale Badge
                </label>
                <input
                  type="text"
                  value={service.typicalScale}
                  onChange={(e) => handleField(index, 'typicalScale', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Tagline
                </label>
                <input
                  type="text"
                  value={service.tagline}
                  onChange={(e) => handleField(index, 'tagline', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={service.description}
                  onChange={(e) => handleField(index, 'description', e.target.value)}
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Key Highlights (one per line)
                </label>
                <textarea
                  rows={4}
                  value={service.highlights.join('\n')}
                  onChange={(e) =>
                    handleField(
                      index,
                      'highlights',
                      e.target.value.split('\n').filter((line) => line.trim() !== '')
                    )
                  }
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Cover Image
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <select
                    aria-label="Choose built-in asset image"
                    value={
                      AVAILABLE_ASSET_IMAGES.some((img) => img.path === service.image)
                        ? service.image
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
                    value={service.image}
                    onChange={(e) => handleField(index, 'image', e.target.value)}
                    placeholder="/images/... or https://..."
                    className="flex-1 rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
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
