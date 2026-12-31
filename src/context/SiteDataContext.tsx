import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  BRAND_INFO,
  BrandInfo,
  DEFAULT_HERO_CONTENT,
  FAQS,
  FaqItem,
  HeroContent,
  InquiryRecord,
  InquiryStatus,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  SAMPLE_INQUIRIES,
  SERVICES,
  ServiceItem,
  TESTIMONIALS,
  TestimonialItem,
} from '../data/zynoraData';

const STORAGE_KEY = 'zynora_site_cms_v1';
const AUTH_SESSION_KEY = 'zynora_admin_authenticated_v1';
export const DEFAULT_ADMIN_PASSCODE = 'zynora2026';

export interface SiteCmsData {
  brandInfo: BrandInfo;
  heroContent: HeroContent;
  services: ServiceItem[];
  portfolio: PortfolioItem[];
  testimonials: TestimonialItem[];
  faqs: FaqItem[];
  inquiries: InquiryRecord[];
  adminPasscode: string;
}

const DEFAULT_SITE_DATA: SiteCmsData = {
  brandInfo: BRAND_INFO,
  heroContent: DEFAULT_HERO_CONTENT,
  services: SERVICES,
  portfolio: PORTFOLIO_ITEMS,
  testimonials: TESTIMONIALS,
  faqs: FAQS,
  inquiries: SAMPLE_INQUIRIES,
  adminPasscode: DEFAULT_ADMIN_PASSCODE,
};

function loadInitialData(): SiteCmsData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteCmsData>;
    return {
      brandInfo: {
        ...DEFAULT_SITE_DATA.brandInfo,
        ...(parsed.brandInfo ?? {}),
        socials: {
          ...DEFAULT_SITE_DATA.brandInfo.socials,
          ...(parsed.brandInfo?.socials ?? {}),
        },
      },
      heroContent: {
        ...DEFAULT_SITE_DATA.heroContent,
        ...(parsed.heroContent ?? {}),
      },
      services: Array.isArray(parsed.services)
        ? parsed.services
        : DEFAULT_SITE_DATA.services,
      portfolio: Array.isArray(parsed.portfolio)
        ? parsed.portfolio
        : DEFAULT_SITE_DATA.portfolio,
      testimonials: Array.isArray(parsed.testimonials)
        ? parsed.testimonials
        : DEFAULT_SITE_DATA.testimonials,
      faqs: Array.isArray(parsed.faqs) ? parsed.faqs : DEFAULT_SITE_DATA.faqs,
      inquiries: Array.isArray(parsed.inquiries)
        ? parsed.inquiries
        : DEFAULT_SITE_DATA.inquiries,
      adminPasscode:
        typeof parsed.adminPasscode === 'string' && parsed.adminPasscode.trim()
          ? parsed.adminPasscode
          : DEFAULT_ADMIN_PASSCODE,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export interface NewInquiryInput {
  fullName: string;
  phone: string;
  email: string;
  eventType: string;
  tentativeDate: string;
  guestCount: string;
  budgetRange: string;
  location: string;
  message: string;
}

interface SiteDataContextValue {
  data: SiteCmsData;
  isAuthenticated: boolean;
  login: (passcode: string) => boolean;
  logout: () => void;
  updateBrandInfo: (brandInfo: BrandInfo) => void;
  updateHeroContent: (heroContent: HeroContent) => void;
  updateServices: (services: ServiceItem[]) => void;
  updatePortfolio: (portfolio: PortfolioItem[]) => void;
  updateTestimonials: (testimonials: TestimonialItem[]) => void;
  updateFaqs: (faqs: FaqItem[]) => void;
  addInquiry: (input: NewInquiryInput) => InquiryRecord;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  updateInquiryNotes: (id: string, internalNotes: string) => void;
  deleteInquiry: (id: string) => void;
  updatePasscode: (newPasscode: string) => void;
  importBackupJson: (rawJson: string) => { ok: boolean; error?: string };
  resetAllData: () => void;
}

const SiteDataContext = createContext<SiteDataContextValue | null>(null);

export const SiteDataProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [data, setData] = useState<SiteCmsData>(loadInitialData);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(AUTH_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  });

  // Persist changes to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [data]);

  // Keep multiple browser tabs synchronized (e.g., Admin tab + Public tab)
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setData(loadInitialData());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const login = useCallback(
    (passcode: string) => {
      const ok = passcode.trim() === data.adminPasscode;
      if (ok) {
        setIsAuthenticated(true);
        try {
          window.sessionStorage.setItem(AUTH_SESSION_KEY, 'true');
        } catch {
          // Ignore storage error
        }
      }
      return ok;
    },
    [data.adminPasscode]
  );

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    try {
      window.sessionStorage.removeItem(AUTH_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  const updateBrandInfo = useCallback((brandInfo: BrandInfo) => {
    setData((prev) => ({ ...prev, brandInfo }));
  }, []);

  const updateHeroContent = useCallback((heroContent: HeroContent) => {
    setData((prev) => ({ ...prev, heroContent }));
  }, []);

  const updateServices = useCallback((services: ServiceItem[]) => {
    setData((prev) => ({ ...prev, services }));
  }, []);

  const updatePortfolio = useCallback((portfolio: PortfolioItem[]) => {
    setData((prev) => ({ ...prev, portfolio }));
  }, []);

  const updateTestimonials = useCallback((testimonials: TestimonialItem[]) => {
    setData((prev) => ({ ...prev, testimonials }));
  }, []);

  const updateFaqs = useCallback((faqs: FaqItem[]) => {
    setData((prev) => ({ ...prev, faqs }));
  }, []);

  const addInquiry = useCallback((input: NewInquiryInput): InquiryRecord => {
    const refCode = `ZYN-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    const record: InquiryRecord = {
      id: `inq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      refCode,
      fullName: input.fullName.trim(),
      phone: input.phone.trim(),
      email: input.email.trim(),
      eventType: input.eventType,
      tentativeDate: input.tentativeDate,
      guestCount: input.guestCount,
      budgetRange: input.budgetRange,
      location: input.location.trim(),
      message: input.message.trim(),
      status: 'New',
      internalNotes: '',
      createdAt: new Date().toISOString(),
    };
    setData((prev) => ({
      ...prev,
      inquiries: [record, ...prev.inquiries],
    }));
    return record;
  }, []);

  const updateInquiryStatus = useCallback((id: string, status: InquiryStatus) => {
    setData((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === id ? { ...inq, status } : inq
      ),
    }));
  }, []);

  const updateInquiryNotes = useCallback((id: string, internalNotes: string) => {
    setData((prev) => ({
      ...prev,
      inquiries: prev.inquiries.map((inq) =>
        inq.id === id ? { ...inq, internalNotes } : inq
      ),
    }));
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      inquiries: prev.inquiries.filter((inq) => inq.id !== id),
    }));
  }, []);

  const updatePasscode = useCallback((newPasscode: string) => {
    const clean = newPasscode.trim();
    if (!clean) return;
    setData((prev) => ({ ...prev, adminPasscode: clean }));
  }, []);

  const importBackupJson = useCallback(
    (rawJson: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(rawJson) as Partial<SiteCmsData>;
        if (!parsed || typeof parsed !== 'object') {
          return { ok: false, error: 'Invalid JSON format.' };
        }
        setData((prev) => ({
          brandInfo: parsed.brandInfo
            ? {
                ...prev.brandInfo,
                ...parsed.brandInfo,
                socials: {
                  ...prev.brandInfo.socials,
                  ...(parsed.brandInfo.socials ?? {}),
                },
              }
            : prev.brandInfo,
          heroContent: parsed.heroContent
            ? { ...prev.heroContent, ...parsed.heroContent }
            : prev.heroContent,
          services: Array.isArray(parsed.services)
            ? parsed.services
            : prev.services,
          portfolio: Array.isArray(parsed.portfolio)
            ? parsed.portfolio
            : prev.portfolio,
          testimonials: Array.isArray(parsed.testimonials)
            ? parsed.testimonials
            : prev.testimonials,
          faqs: Array.isArray(parsed.faqs) ? parsed.faqs : prev.faqs,
          inquiries: Array.isArray(parsed.inquiries)
            ? parsed.inquiries
            : prev.inquiries,
          adminPasscode:
            typeof parsed.adminPasscode === 'string' &&
            parsed.adminPasscode.trim()
              ? parsed.adminPasscode
              : prev.adminPasscode,
        }));
        return { ok: true };
      } catch {
        return { ok: false, error: 'Could not parse JSON file.' };
      }
    },
    []
  );

  const resetAllData = useCallback(() => {
    setData(DEFAULT_SITE_DATA);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  }, []);

  return (
    <SiteDataContext.Provider
      value={{
        data,
        isAuthenticated,
        login,
        logout,
        updateBrandInfo,
        updateHeroContent,
        updateServices,
        updatePortfolio,
        updateTestimonials,
        updateFaqs,
        addInquiry,
        updateInquiryStatus,
        updateInquiryNotes,
        deleteInquiry,
        updatePasscode,
        importBackupJson,
        resetAllData,
      }}
    >
      {children}
    </SiteDataContext.Provider>
  );
};

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used inside SiteDataProvider');
  }
  return ctx;
}
