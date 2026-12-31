import React, { useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  ExternalLink,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquareQuote,
  Settings,
  ShieldCheck,
} from 'lucide-react';
import {
  DEFAULT_ADMIN_PASSCODE,
  useSiteData,
} from '../../context/SiteDataContext';
import { InquiriesTab } from './InquiriesTab';
import { PortfolioTab } from './PortfolioTab';
import { ReviewsFaqTab } from './ReviewsFaqTab';
import { ServicesTab } from './ServicesTab';
import { SettingsTab } from './SettingsTab';

type AdminTab =
  | 'overview'
  | 'inquiries'
  | 'services'
  | 'portfolio'
  | 'reviews'
  | 'settings';

interface AdminPortalProps {
  onExitToSite: () => void;
}

export const AdminPortal: React.FC<AdminPortalProps> = ({ onExitToSite }) => {
  const { data, isAuthenticated, login, logout } = useSiteData();
  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');

  const stats = useMemo(() => {
    const total = data.inquiries.length;
    const newCount = data.inquiries.filter((i) => i.status === 'New').length;
    const bookedCount = data.inquiries.filter(
      (i) => i.status === 'Booked'
    ).length;
    return {
      total,
      newCount,
      bookedCount,
      servicesCount: data.services.length,
      portfolioCount: data.portfolio.length,
    };
  }, [data.inquiries, data.services.length, data.portfolio.length]);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = login(passcodeInput);
    if (!ok) {
      setLoginError('Incorrect passcode. Please try again.');
      return;
    }
    setLoginError('');
    setPasscodeInput('');
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F4] px-4 py-12">
        <div className="w-full max-w-md rounded-3xl border border-[#E5DFD3] bg-white p-7 shadow-lg sm:p-9">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0F4C3A] text-[#DFB56C]">
              <Lock className="h-5 w-5" />
            </span>
            <div>
              <h1 className="font-display text-2xl font-semibold text-[#14211C]">
                {data.brandInfo.name} Admin Portal
              </h1>
              <p className="text-xs text-[#4E5D57]">
                Events, Leads & Content Manager
              </p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-passcode"
                className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#374640]"
              >
                Admin Passcode
              </label>
              <input
                id="admin-passcode"
                type="password"
                autoFocus
                value={passcodeInput}
                onChange={(e) => setPasscodeInput(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-4 py-3 text-sm text-[#14211C] focus:border-[#0F4C3A] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0F4C3A]/15"
              />
              {loginError && (
                <p role="alert" className="mt-1.5 text-xs font-medium text-[#B42318]">
                  {loginError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full cursor-pointer rounded-full bg-[#0F4C3A] py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0A382B]"
            >
              Sign In to Admin Portal
            </button>
          </form>

          <div className="mt-5 rounded-2xl border border-[#E5DFD3] bg-[#FAF8F4] p-3.5 text-xs text-[#4E5D57]">
            <p className="font-semibold text-[#14211C]">Initial Setup Access</p>
            <p className="mt-1">
              Default passcode:{' '}
              <code className="rounded bg-white px-1.5 py-0.5 font-mono font-semibold text-[#0F4C3A]">
                {DEFAULT_ADMIN_PASSCODE}
              </code>{' '}
              (you can change this inside <strong>Settings</strong>).
            </p>
          </div>

          <div className="mt-5 text-center">
            <button
              type="button"
              onClick={onExitToSite}
              className="cursor-pointer text-xs font-semibold text-[#0F4C3A] hover:underline"
            >
              ← Return to Public Website
            </button>
          </div>
        </div>
      </div>
    );
  }

  const navItems: {
    id: AdminTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    {
      id: 'inquiries',
      label: 'Inquiries CRM',
      icon: Inbox,
      badge: stats.newCount > 0 ? stats.newCount : undefined,
    },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'portfolio', label: 'Portfolio', icon: FolderKanban },
    { id: 'reviews', label: 'Reviews & FAQ', icon: MessageSquareQuote },
    { id: 'settings', label: 'Site Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#14211C]">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5DFD3] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0F4C3A] text-[#DFB56C]">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <span className="font-display text-xl font-semibold text-[#14211C]">
                {data.brandInfo.name} Portal
              </span>
              <span className="ml-2 hidden rounded-full bg-[#E9F1ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F4C3A] sm:inline-block">
                Live Sync Enabled
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onExitToSite}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#D9D1C3] bg-white px-4 py-2 text-xs font-semibold text-[#14211C] transition-colors hover:border-[#0F4C3A]"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#0F4C3A]" />
              <span>View Public Site</span>
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#14211C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0F4C3A]"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Lock</span>
            </button>
          </div>
        </div>

        {/* Horizontal Nav Tabs */}
        <nav
          aria-label="Admin navigation"
          className="mx-auto flex max-w-7xl gap-1 overflow-x-auto border-t border-[#E5DFD3]/70 px-4 py-2 sm:px-6 lg:px-8"
        >
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#0F4C3A] text-white'
                    : 'text-[#4E5D57] hover:bg-[#E9F1ED] hover:text-[#0F4C3A]'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
                {item.badge !== undefined && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                      active
                        ? 'bg-[#DFB56C] text-[#14211C]'
                        : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-3xl font-semibold text-[#14211C] sm:text-4xl">
                Welcome back, {data.brandInfo.name} Team
              </h1>
              <p className="mt-1 text-sm text-[#4E5D57]">
                Manage incoming event leads and update your public showcase from one place.
              </p>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  New / Unread Inquiries
                </p>
                <p className="font-display mt-2 text-4xl font-bold text-[#C6923A]">
                  {stats.newCount}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="mt-3 cursor-pointer text-xs font-semibold text-[#0F4C3A] hover:underline"
                >
                  Open Inbox →
                </button>
              </div>

              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  Total Leads Tracked
                </p>
                <p className="font-display mt-2 text-4xl font-bold text-[#14211C]">
                  {stats.total}
                </p>
                <p className="mt-3 text-xs text-[#4E5D57]">
                  Synced from public inquiry form
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  Booked Events
                </p>
                <p className="font-display mt-2 text-4xl font-bold text-[#0F4C3A]">
                  {stats.bookedCount}
                </p>
                <p className="mt-3 inline-flex items-center gap-1 text-xs text-[#0F4C3A]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Confirmed retainers
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5DFD3] bg-white p-5 shadow-2xs">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#4E5D57]">
                  Live Catalog
                </p>
                <p className="font-display mt-2 text-4xl font-bold text-[#14211C]">
                  {stats.servicesCount} / {stats.portfolioCount}
                </p>
                <p className="mt-3 text-xs text-[#4E5D57]">
                  Services / Portfolio projects
                </p>
              </div>
            </div>

            {/* Recent Inquiries Preview */}
            <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-2xs">
              <div className="flex items-center justify-between border-b border-[#E5DFD3] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#14211C]">
                  Latest Event Inquiries
                </h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('inquiries')}
                  className="cursor-pointer text-xs font-semibold text-[#0F4C3A] hover:underline"
                >
                  Manage All ({stats.total}) →
                </button>
              </div>

              <div className="divide-y divide-[#E5DFD3]">
                {data.inquiries.slice(0, 4).map((inq) => (
                  <div
                    key={inq.id}
                    className="flex flex-col justify-between gap-2 py-3.5 sm:flex-row sm:items-center"
                  >
                    <div>
                      <p className="text-sm font-semibold text-[#14211C]">
                        {inq.fullName}{' '}
                        <span className="font-normal text-[#4E5D57]">
                          • {inq.eventType}
                        </span>
                      </p>
                      <p className="text-xs text-[#4E5D57]">
                        {inq.location || 'Malappuram'} • {inq.guestCount} •{' '}
                        {inq.budgetRange}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-[#E9F1ED] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F4C3A]">
                        {inq.status}
                      </span>
                      <span className="font-mono text-[11px] text-[#4E5D57]">
                        {inq.refCode}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'inquiries' && <InquiriesTab />}
        {activeTab === 'services' && <ServicesTab />}
        {activeTab === 'portfolio' && <PortfolioTab />}
        {activeTab === 'reviews' && <ReviewsFaqTab />}
        {activeTab === 'settings' && <SettingsTab />}
      </main>
    </div>
  );
};
