'use client';

import { createContext, useContext, useSyncExternalStore } from 'react';
import { COMPANIES_DATA, COMPANY_LIST } from '../data/companiesData';

const CompanyContext = createContext({
  currentCompanyId: 'aims-group',
  currentCompany: COMPANIES_DATA['aims-group'],
  setCompany: () => {},
  allCompanies: COMPANY_LIST,
  isMainGroup: true,
});

const listeners = new Set();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener) {
  listeners.add(listener);
  if (typeof window !== 'undefined') {
    window.addEventListener('popstate', listener);
    window.addEventListener('storage', listener);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('popstate', listener);
      window.removeEventListener('storage', listener);
    }
  };
}

function getSnapshot() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const companyParam = urlParams.get('company');
    if (companyParam && COMPANIES_DATA[companyParam]) {
      return companyParam;
    }
    const saved = localStorage.getItem('aims_selected_company');
    if (saved && COMPANIES_DATA[saved]) {
      return saved;
    }
  } catch {
    // Fallback
  }
  return 'aims-group';
}

function getServerSnapshot() {
  return 'aims-group';
}

export function CompanyProvider({ children }) {
  // Synchronize identically on server and client during hydration, then read URL/localStorage
  const currentCompanyId = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setCompany = (companyId) => {
    if (!COMPANIES_DATA[companyId]) return;

    try {
      if (typeof window !== 'undefined') {
        localStorage.setItem('aims_selected_company', companyId);

        const url = new URL(window.location.href);
        if (companyId === 'aims-group') {
          url.searchParams.delete('company');
        } else {
          url.searchParams.set('company', companyId);
        }
        window.history.replaceState({}, '', url.toString());
      }
    } catch {
      // Fallback
    }

    notifyListeners();
  };

  const currentCompany = COMPANIES_DATA[currentCompanyId] || COMPANIES_DATA['aims-group'];
  const isMainGroup = currentCompanyId === 'aims-group';

  return (
    <CompanyContext.Provider
      value={{
        currentCompanyId,
        currentCompany,
        setCompany,
        allCompanies: COMPANY_LIST,
        isMainGroup,
      }}
    >
      {children}
    </CompanyContext.Provider>
  );
}

export function useCompany() {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
}
