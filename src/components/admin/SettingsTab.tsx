import React, { useRef, useState } from 'react';
import { Download, KeyRound, RotateCcw, Save, Upload } from 'lucide-react';
import { useSiteData } from '../../context/SiteDataContext';
import { BrandInfo, HeroContent } from '../../data/zynoraData';

export const SettingsTab: React.FC = () => {
  const {
    data,
    updateBrandInfo,
    updateHeroContent,
    updatePasscode,
    importBackupJson,
    resetAllData,
  } = useSiteData();

  const [brand, setBrand] = useState<BrandInfo>(data.brandInfo);
  const [hero, setHero] = useState<HeroContent>(data.heroContent);
  const [newPasscode, setNewPasscode] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    window.setTimeout(() => setStatusMessage(null), 3000);
  };

  const handleSaveSiteSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedPhoneDigits = brand.phoneDisplay.replace(/[^+\d]/g, '');
    const syncedBrand: BrandInfo = {
      ...brand,
      phoneHref: cleanedPhoneDigits
        ? `tel:${cleanedPhoneDigits}`
        : brand.phoneHref,
    };
    updateBrandInfo(syncedBrand);
    updateHeroContent(hero);
    notify('Hero & contact settings saved to the live site.');
  };

  const handleChangePasscode = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPasscode.trim().length < 4) {
      notify('Passcode must be at least 4 characters.');
      return;
    }
    updatePasscode(newPasscode);
    setNewPasscode('');
    notify('Admin passcode updated.');
  };

  const handleExportBackup = () => {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `zynora-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Full JSON backup downloaded.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importBackupJson(text);
    if (res.ok) {
      notify('Backup restored! Refreshing form fields...');
      window.setTimeout(() => window.location.reload(), 600);
    } else {
      notify(res.error ?? 'Import failed.');
    }
    e.target.value = '';
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#14211C] sm:text-3xl">
            Site Settings, Hero & Backups
          </h2>
          <p className="text-sm text-[#4E5D57]">
            Control headline copy, phone/WhatsApp contacts, service areas, and admin security.
          </p>
        </div>
        {statusMessage && (
          <div
            role="status"
            className="rounded-full border border-[#0F4C3A]/30 bg-[#E9F1ED] px-4 py-1.5 text-xs font-semibold text-[#0F4C3A]"
          >
            {statusMessage}
          </div>
        )}
      </div>

      <form onSubmit={handleSaveSiteSettings} className="space-y-6">
        {/* Hero Copy */}
        <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-2xs space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#14211C]">
            Hero Headline & Metrics
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Location Pill Badge
              </label>
              <input
                type="text"
                value={hero.badgeText}
                onChange={(e) => setHero({ ...hero, badgeText: e.target.value })}
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Headline Start
              </label>
              <input
                type="text"
                value={hero.headlineStart}
                onChange={(e) =>
                  setHero({ ...hero, headlineStart: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Italic Highlight
                </label>
                <input
                  type="text"
                  value={hero.headlineHighlight}
                  onChange={(e) =>
                    setHero({ ...hero, headlineHighlight: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#374640]">
                  Headline End
                </label>
                <input
                  type="text"
                  value={hero.headlineEnd}
                  onChange={(e) =>
                    setHero({ ...hero, headlineEnd: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Value Proposition Subheadline
              </label>
              <textarea
                rows={2}
                value={hero.subheadline}
                onChange={(e) =>
                  setHero({ ...hero, subheadline: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Availability Title
              </label>
              <input
                type="text"
                value={hero.availabilityHeadline}
                onChange={(e) =>
                  setHero({ ...hero, availabilityHeadline: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Availability Corridors
              </label>
              <input
                type="text"
                value={hero.availabilitySubtext}
                onChange={(e) =>
                  setHero({ ...hero, availabilitySubtext: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
          </div>

          {/* 3 Metrics */}
          <div className="grid gap-3 border-t border-[#E5DFD3] pt-4 sm:grid-cols-3">
            {hero.metrics.map((m, idx) => (
              <div
                key={idx}
                className="space-y-1.5 rounded-xl border border-[#E5DFD3] bg-[#FAF8F4] p-3"
              >
                <input
                  type="text"
                  value={m.value}
                  onChange={(e) => {
                    const next = hero.metrics.map((item, i) =>
                      i === idx ? { ...item, value: e.target.value } : item
                    );
                    setHero({ ...hero, metrics: next });
                  }}
                  className="w-full rounded-lg border border-[#D9D1C3] bg-white px-2.5 py-1 text-sm font-bold text-[#0F4C3A]"
                />
                <input
                  type="text"
                  value={m.label}
                  onChange={(e) => {
                    const next = hero.metrics.map((item, i) =>
                      i === idx ? { ...item, label: e.target.value } : item
                    );
                    setHero({ ...hero, metrics: next });
                  }}
                  className="w-full rounded-lg border border-[#D9D1C3] bg-white px-2.5 py-1 text-xs text-[#4E5D57]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Contact & Brand Info */}
        <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-2xs space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#14211C]">
            Brand, Contact & WhatsApp Routing
          </h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Brand Name
              </label>
              <input
                type="text"
                value={brand.name}
                onChange={(e) => setBrand({ ...brand, name: e.target.value })}
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Full Company Name
              </label>
              <input
                type="text"
                value={brand.fullName}
                onChange={(e) =>
                  setBrand({ ...brand, fullName: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Phone Display (Click-to-Call)
              </label>
              <input
                type="text"
                value={brand.phoneDisplay}
                onChange={(e) =>
                  setBrand({ ...brand, phoneDisplay: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                WhatsApp Number (Country code + digits, no +)
              </label>
              <input
                type="text"
                value={brand.whatsappNumber}
                onChange={(e) =>
                  setBrand({
                    ...brand,
                    whatsappNumber: e.target.value.replace(/\D/g, ''),
                  })
                }
                placeholder="919847054321"
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Email Address
              </label>
              <input
                type="email"
                value={brand.email}
                onChange={(e) => setBrand({ ...brand, email: e.target.value })}
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Working Hours
              </label>
              <input
                type="text"
                value={brand.hours}
                onChange={(e) => setBrand({ ...brand, hours: e.target.value })}
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Studio Address
              </label>
              <input
                type="text"
                value={brand.address}
                onChange={(e) =>
                  setBrand({ ...brand, address: e.target.value })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-semibold text-[#374640]">
                Service Areas (comma-separated)
              </label>
              <input
                type="text"
                value={brand.serviceAreas.join(', ')}
                onChange={(e) =>
                  setBrand({
                    ...brand,
                    serviceAreas: e.target.value
                      .split(',')
                      .map((s) => s.trim())
                      .filter(Boolean),
                  })
                }
                className="w-full rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#0F4C3A] px-6 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#0A382B]"
            >
              <Save className="h-4 w-4" />
              <span>Save Hero & Contact Settings</span>
            </button>
          </div>
        </div>
      </form>

      {/* Security & Data Backup */}
      <div className="grid gap-6 lg:grid-cols-2">
        <form
          onSubmit={handleChangePasscode}
          className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-2xs space-y-4"
        >
          <div className="flex items-center gap-2 text-[#0F4C3A]">
            <KeyRound className="h-5 w-5" />
            <h3 className="font-display text-2xl font-semibold text-[#14211C]">
              Admin Passcode
            </h3>
          </div>
          <p className="text-xs text-[#4E5D57]">
            Update the passcode required to open the Zynora Admin Portal on this browser.
          </p>
          <div className="flex gap-2">
            <input
              type="password"
              value={newPasscode}
              onChange={(e) => setNewPasscode(e.target.value)}
              placeholder="New passcode (min 4 chars)"
              className="flex-1 rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-3 py-2 text-sm"
            />
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[#14211C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0F4C3A]"
            >
              Update
            </button>
          </div>
        </form>

        <div className="rounded-3xl border border-[#E5DFD3] bg-white p-6 shadow-2xs space-y-4">
          <h3 className="font-display text-2xl font-semibold text-[#14211C]">
            Backup & Restore
          </h3>
          <p className="text-xs text-[#4E5D57]">
            Download all inquiries, services, portfolio, and settings as JSON, or restore from a previous backup.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExportBackup}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#14211C] hover:border-[#0F4C3A]"
            >
              <Download className="h-4 w-4 text-[#0F4C3A]" />
              <span>Export JSON</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D9D1C3] bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#14211C] hover:border-[#0F4C3A]"
            >
              <Upload className="h-4 w-4 text-[#0F4C3A]" />
              <span>Import JSON</span>
            </button>

            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-[#B42318] hover:bg-red-100"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Defaults</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  resetAllData();
                  setConfirmReset(false);
                  window.location.reload();
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#B42318] px-4 py-2 text-xs font-semibold text-white"
              >
                Confirm Factory Reset
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
