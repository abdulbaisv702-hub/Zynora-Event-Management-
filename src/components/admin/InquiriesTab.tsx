import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { InquiryRecord, InquiryStatus } from '../../data/zynoraData';

const STATUS_OPTIONS: InquiryStatus[] = [
  'New',
  'Contacted',
  'Quoted',
  'Booked',
  'Archived',
];

const STATUS_BADGE: Record<InquiryStatus, string> = {
  New: 'bg-amber-50 text-amber-800 border-amber-200',
  Contacted: 'bg-sky-50 text-sky-800 border-sky-200',
  Quoted: 'bg-indigo-50 text-indigo-800 border-indigo-200',
  Booked: 'bg-[#E9F1ED] text-[#0F4C3A] border-[#0F4C3A]/30',
  Archived: 'bg-stone-100 text-stone-600 border-stone-200',
};

function sanitizePhoneForWa(phone: string): string {
  const digits = phone.replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export const InquiriesTab: React.FC = () => {
  const { data, updateInquiryStatus, updateInquiryNotes, deleteInquiry } =
    useSiteData();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<InquiryStatus | 'All'>('All');
  const [expandedId, setExpandedId] = useState<string | null>(
    data.inquiries[0]?.id ?? null
  );

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return data.inquiries.filter((inq) => {
      if (statusFilter !== 'All' && inq.status !== statusFilter) return false;
      if (!q) return true;
      return (
        inq.fullName.toLowerCase().includes(q) ||
        inq.phone.toLowerCase().includes(q) ||
        inq.refCode.toLowerCase().includes(q) ||
        inq.eventType.toLowerCase().includes(q) ||
        inq.location.toLowerCase().includes(q)
      );
    });
  }, [data.inquiries, searchQuery, statusFilter]);

  const exportCsv = () => {
    const headers = [
      'RefCode',
      'Status',
      'FullName',
      'Phone',
      'Email',
      'EventType',
      'TentativeDate',
      'GuestCount',
      'BudgetRange',
      'Location',
      'Message',
      'InternalNotes',
      'CreatedAt',
    ];
    const escape = (val: string) =>
      `"${(val ?? '').replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
    const rows = data.inquiries.map((inq) =>
      [
        inq.refCode,
        inq.status,
        inq.fullName,
        inq.phone,
        inq.email,
        inq.eventType,
        inq.tentativeDate,
        inq.guestCount,
        inq.budgetRange,
        inq.location,
        inq.message,
        inq.internalNotes,
        inq.createdAt,
      ]
        .map(escape)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `zynora-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const buildClientReplyWa = (inq: InquiryRecord) => {
    const waDigits = sanitizePhoneForWa(inq.phone);
    const text = `Hello ${inq.fullName}, this is ${data.brandInfo.name} Events (Manjeri) regarding your inquiry (${inq.refCode}) for ${inq.eventType}. Would you be available for a quick 5-minute call today to discuss your concept & quote?`;
    return `https://wa.me/${waDigits}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="space-y-6">
      {/* Header & Export */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#14211C] sm:text-3xl">
            Event Inquiries & Lead CRM
          </h2>
          <p className="text-sm text-[#4E5D57]">
            Every submission from your website inquiry form arrives here automatically.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          disabled={data.inquiries.length === 0}
          className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#D9D1C3] bg-white px-4 py-2 text-xs font-semibold text-[#14211C] transition-colors hover:border-[#0F4C3A] hover:text-[#0F4C3A] disabled:opacity-50"
        >
          <Download className="h-4 w-4" />
          <span>Export CSV ({data.inquiries.length})</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#E5DFD3] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(['All', ...STATUS_OPTIONS] as const).map((status) => {
            const count =
              status === 'All'
                ? data.inquiries.length
                : data.inquiries.filter((i) => i.status === status).length;
            const active = statusFilter === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F4C3A] text-white'
                    : 'bg-[#FAF8F4] text-[#4E5D57] hover:bg-[#E9F1ED] hover:text-[#0F4C3A]'
                }`}
              >
                {status} ({count})
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4E5D57]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name, phone, venue..."
            aria-label="Search inquiries"
            className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] py-2 pl-9 pr-3 text-xs text-[#14211C] placeholder:text-[#84928B] focus:border-[#0F4C3A] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Inquiries List */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-[#D9D1C3] bg-white p-10 text-center">
          <p className="font-display text-xl font-semibold text-[#14211C]">
            No matching inquiries
          </p>
          <p className="mt-1 text-sm text-[#4E5D57]">
            Try clearing your search or status filter.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => {
            const isExpanded = expandedId === inq.id;
            return (
              <article
                key={inq.id}
                className="overflow-hidden rounded-2xl border border-[#E5DFD3] bg-white shadow-2xs transition-shadow hover:shadow-sm"
              >
                {/* Row Summary */}
                <div className="flex flex-col justify-between gap-3 p-4 sm:flex-row sm:items-center sm:p-5">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : inq.id)}
                    className="flex flex-1 cursor-pointer flex-col text-left"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold text-[#4E5D57]">
                        {inq.refCode}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE[inq.status]}`}
                      >
                        {inq.status}
                      </span>
                      <span className="rounded-full bg-[#FAF8F4] px-2.5 py-0.5 text-[11px] font-medium text-[#374640]">
                        {inq.eventType}
                      </span>
                    </div>
                    <h3 className="font-display mt-1.5 text-xl font-semibold text-[#14211C]">
                      {inq.fullName}
                    </h3>
                    <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4E5D57]">
                      <span className="inline-flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5 text-[#0F4C3A]" />
                        {inq.phone}
                      </span>
                      {inq.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#C6923A]" />
                          {inq.location}
                        </span>
                      )}
                      {inq.tentativeDate && (
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5 text-[#0F4C3A]" />
                          {inq.tentativeDate}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5 text-[#4E5D57]" />
                        {inq.guestCount}
                      </span>
                    </div>
                  </button>

                  {/* Quick Actions */}
                  <div className="flex flex-wrap items-center gap-2">
                    <select
                      aria-label={`Status for ${inq.fullName}`}
                      value={inq.status}
                      onChange={(e) =>
                        updateInquiryStatus(inq.id, e.target.value as InquiryStatus)
                      }
                      className="rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-1.5 text-xs font-semibold text-[#14211C] focus:border-[#0F4C3A] focus:outline-none"
                    >
                      {STATUS_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>

                    <a
                      href={buildClientReplyWa(inq)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F4C3A] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0A382B]"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={`tel:${inq.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 rounded-xl border border-[#D9D1C3] bg-white px-3 py-1.5 text-xs font-semibold text-[#14211C] hover:bg-[#FAF8F4]"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#0F4C3A]" />
                      <span>Call</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : inq.id)}
                      className="cursor-pointer rounded-xl border border-[#E5DFD3] px-3 py-1.5 text-xs font-semibold text-[#4E5D57] hover:bg-[#FAF8F4]"
                    >
                      {isExpanded ? 'Hide' : 'Details'}
                    </button>
                  </div>
                </div>

                {/* Expanded Details + Coordinator Notes */}
                {isExpanded && (
                  <div className="border-t border-[#E5DFD3] bg-[#FAF8F4]/70 p-4 sm:p-5">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2 text-xs">
                        <p className="font-semibold uppercase tracking-wider text-[#4E5D57]">
                          Client Brief
                        </p>
                        <div className="rounded-xl border border-[#E5DFD3] bg-white p-3.5 space-y-1.5 text-sm text-[#14211C]">
                          <p>
                            <span className="text-xs text-[#4E5D57]">Budget Range: </span>
                            <strong>{inq.budgetRange}</strong>
                          </p>
                          {inq.email && (
                            <p className="flex items-center gap-1.5 text-xs text-[#374640]">
                              <Mail className="h-3.5 w-3.5 text-[#0F4C3A]" />
                              {inq.email}
                            </p>
                          )}
                          <p className="pt-1 text-sm leading-relaxed text-[#2A3933]">
                            {inq.message || 'No additional notes provided.'}
                          </p>
                          <p className="pt-1 text-[11px] text-[#4E5D57]">
                            Received: {new Date(inq.createdAt).toLocaleString()}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between">
                          <label
                            htmlFor={`notes-${inq.id}`}
                            className="font-semibold uppercase tracking-wider text-[#4E5D57]"
                          >
                            Internal Coordinator Notes
                          </label>
                          <button
                            type="button"
                            onClick={() => deleteInquiry(inq.id)}
                            className="inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[#B42318] hover:underline"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Delete Lead</span>
                          </button>
                        </div>
                        <textarea
                          id={`notes-${inq.id}`}
                          rows={4}
                          value={inq.internalNotes}
                          onChange={(e) => updateInquiryNotes(inq.id, e.target.value)}
                          placeholder="Add call notes, quoted amount, venue inspection status..."
                          className="w-full rounded-xl border border-[#D9D1C3] bg-white p-3 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
