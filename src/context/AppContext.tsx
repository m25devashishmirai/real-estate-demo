import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CurrencyCode, LanguageCode, PROPERTIES, Property } from '../data/properties';

export interface EnquiryLead {
  id: string;
  name: string;
  email: string;
  phone?: string;
  date?: string;
  message?: string;
  property: string;
  type: 'Viewing' | 'Consultation' | 'Valuation' | 'Contact' | 'Partnership';
  created: string;
}

interface AppContextValue {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  language: LanguageCode;
  setLanguage: (l: LanguageCode) => void;
  savedIds: number[];
  toggleSave: (id: number) => void;
  isSaved: (id: number) => boolean;
  compareIds: number[];
  toggleCompare: (id: number) => void;
  clearCompare: () => void;
  isCompareOpen: boolean;
  setCompareOpen: (v: boolean) => void;
  leads: EnquiryLead[];
  addLead: (lead: Omit<EnquiryLead, 'id' | 'created'>) => void;
  clearLeads: () => void;
  enquiryProperty: Property | null;
  isEnquiryOpen: boolean;
  openEnquiry: (property?: Property | null) => void;
  closeEnquiry: () => void;
  isSavedDrawerOpen: boolean;
  setSavedDrawerOpen: (v: boolean) => void;
  isInboxOpen: boolean;
  setInboxOpen: (v: boolean) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function loadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => loadStorage('aurelia-currency', 'USD'));
  const [language, setLanguage] = useState<LanguageCode>('EN');
  const [savedIds, setSavedIds] = useState<number[]>(() =>
    loadStorage<number[]>('aurelia-saved', []).filter((id) => PROPERTIES.some((p) => p.id === id))
  );
  const [compareIds, setCompareIds] = useState<number[]>([]);
  const [isCompareOpen, setCompareOpen] = useState(false);
  const [leads, setLeads] = useState<EnquiryLead[]>(() => loadStorage<EnquiryLead[]>('aurelia-enquiries', []));
  const [enquiryProperty, setEnquiryProperty] = useState<Property | null>(null);
  const [isEnquiryOpen, setEnquiryOpen] = useState(false);
  const [isSavedDrawerOpen, setSavedDrawerOpen] = useState(false);
  const [isInboxOpen, setInboxOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const setCurrency = useCallback(
    (c: CurrencyCode) => {
      setCurrencyState(c);
      saveStorage('aurelia-currency', c);
      showToast(`Prices displayed in ${c}`);
    },
    [showToast]
  );

  const toggleSave = useCallback(
    (id: number) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        saveStorage('aurelia-saved', next);
        showToast(exists ? 'Removed from shortlist' : 'Added to your shortlist');
        return next;
      });
    },
    [showToast]
  );

  const isSaved = useCallback((id: number) => savedIds.includes(id), [savedIds]);

  const toggleCompare = useCallback(
    (id: number) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          showToast('Removed from comparison');
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 3) {
          showToast('Compare up to 3 residences at a time');
          return prev;
        }
        showToast('Added to comparison tray');
        return [...prev, id];
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => setCompareIds([]), []);

  const addLead = useCallback(
    (lead: Omit<EnquiryLead, 'id' | 'created'>) => {
      const entry: EnquiryLead = {
        ...lead,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        created: new Date().toISOString(),
      };
      setLeads((prev) => {
        const next = [entry, ...prev];
        saveStorage('aurelia-enquiries', next);
        return next;
      });
      showToast('Demo enquiry saved locally');
    },
    [showToast]
  );

  const clearLeads = useCallback(() => {
    setLeads([]);
    saveStorage('aurelia-enquiries', []);
    showToast('Sample enquiries cleared');
  }, [showToast]);

  const openEnquiry = useCallback((property: Property | null = null) => {
    setEnquiryProperty(property);
    setEnquiryOpen(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    setEnquiryOpen(false);
  }, []);

  return (
    <AppContext.Provider
      value={{
        currency,
        setCurrency,
        language,
        setLanguage,
        savedIds,
        toggleSave,
        isSaved,
        compareIds,
        toggleCompare,
        clearCompare,
        isCompareOpen,
        setCompareOpen,
        leads,
        addLead,
        clearLeads,
        enquiryProperty,
        isEnquiryOpen,
        openEnquiry,
        closeEnquiry,
        isSavedDrawerOpen,
        setSavedDrawerOpen,
        isInboxOpen,
        setInboxOpen,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
