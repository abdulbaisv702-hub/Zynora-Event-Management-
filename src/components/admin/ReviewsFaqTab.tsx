import React, { useState } from 'react';
import { Plus, Save, Star, Trash2 } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { FaqItem, TestimonialItem } from '../../data/zynoraData';

export const ReviewsFaqTab: React.FC = () => {
  const { data, updateTestimonials, updateFaqs } = useSiteData();
  const [reviews, setReviews] = useState<TestimonialItem[]>(data.testimonials);
  const [faqs, setFaqs] = useState<FaqItem[]>(data.faqs);
  const [savedNotice, setSavedNotice] = useState(false);

  const updateReview = <K extends keyof TestimonialItem>(
    idx: number,
    key: K,
    val: TestimonialItem[K]
  ) => {
    setReviews((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [key]: val } : item))
    );
  };

  const updateFaq = <K extends keyof FaqItem>(
    idx: number,
    key: K,
    val: FaqItem[K]
  ) => {
    setFaqs((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, [key]: val } : item))
    );
  };

  const addReview = () => {
    setReviews((prev) => [
      {
        id: `rev-${Date.now()}`,
        name: 'Client Name',
        roleOrRelation: 'Event Host',
        eventType: 'Wedding Reception',
        location: 'Manjeri, Malappuram',
        quote: 'Share authentic feedback from your client here.',
        rating: 5,
      },
      ...prev,
    ]);
  };

  const addFaq = () => {
    setFaqs((prev) => [
      ...prev,
      {
        id: `faq-${Date.now()}`,
        question: 'New frequently asked question?',
        answer: 'Clear, helpful answer for prospective clients.',
      },
    ]);
  };

  const handleSaveAll = () => {
    updateTestimonials(reviews);
    updateFaqs(faqs);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="space-y-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#14211C] sm:text-3xl">
            Client Reviews & FAQ Content
          </h2>
          <p className="text-sm text-[#4E5D57]">
            Keep social proof fresh and answer common booking questions upfront.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSaveAll}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#0F4C3A] px-5 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#0A382B]"
        >
          <Save className="h-4 w-4" />
          <span>{savedNotice ? 'Reviews & FAQs Saved!' : 'Save Reviews & FAQs'}</span>
        </button>
      </div>

      {/* Testimonials */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#14211C]">
            Testimonials ({reviews.length})
          </h3>
          <button
            type="button"
            onClick={addReview}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D1C3] bg-white px-4 py-1.5 text-xs font-semibold text-[#14211C] hover:border-[#0F4C3A]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Review</span>
          </button>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {reviews.map((rev, idx) => (
            <div
              key={rev.id}
              className="space-y-3 rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-2.5">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => updateReview(idx, 'rating', star)}
                      aria-label={`Set ${star} stars`}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`h-4 w-4 ${
                          star <= rev.rating
                            ? 'fill-[#C6923A] text-[#C6923A]'
                            : 'text-[#D9D1C3]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setReviews((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#B42318] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              </div>

              <input
                type="text"
                value={rev.name}
                onChange={(e) => updateReview(idx, 'name', e.target.value)}
                placeholder="Client Name"
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm font-semibold text-[#14211C]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={rev.roleOrRelation}
                  onChange={(e) =>
                    updateReview(idx, 'roleOrRelation', e.target.value)
                  }
                  placeholder="Role / Relation"
                  className="rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-1.5 text-xs text-[#14211C]"
                />
                <input
                  type="text"
                  value={rev.location}
                  onChange={(e) => updateReview(idx, 'location', e.target.value)}
                  placeholder="Location"
                  className="rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-1.5 text-xs text-[#14211C]"
                />
              </div>
              <input
                type="text"
                value={rev.eventType}
                onChange={(e) => updateReview(idx, 'eventType', e.target.value)}
                placeholder="Event Type"
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-1.5 text-xs text-[#14211C]"
              />
              <textarea
                rows={3}
                value={rev.quote}
                onChange={(e) => updateReview(idx, 'quote', e.target.value)}
                placeholder="Client quote..."
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs leading-relaxed text-[#14211C]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-2xl font-semibold text-[#14211C]">
            FAQ Accordion ({faqs.length})
          </h3>
          <button
            type="button"
            onClick={addFaq}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D1C3] bg-white px-4 py-1.5 text-xs font-semibold text-[#14211C] hover:border-[#0F4C3A]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add FAQ</span>
          </button>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={faq.id}
              className="space-y-2.5 rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0F4C3A]">
                  Question #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setFaqs((prev) => prev.filter((_, i) => i !== idx))
                  }
                  className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#B42318] hover:underline"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>
              <input
                type="text"
                value={faq.question}
                onChange={(e) => updateFaq(idx, 'question', e.target.value)}
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm font-semibold text-[#14211C]"
              />
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => updateFaq(idx, 'answer', e.target.value)}
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-xs leading-relaxed text-[#4E5D57]"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
