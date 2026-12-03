'use client';

import { createContext, useContext, useEffect, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';

export type Preference = 'light' | 'dark' | 'system';
const storageKey = 'akarin-appearance';
let volatilePreference: Preference | null = null;

function preference(): Preference {
  if (volatilePreference) return volatilePreference;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {}
  return 'system';
}

function snapshot() {
  const selected = preference();
  const appearance = selected === 'system'
    ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : selected;
  return `${selected}:${appearance}`;
}

function syncDocument() {
  const appearance = snapshot().split(':')[1];
  document.documentElement.dataset.colorMode = appearance;
  document.documentElement.dataset.theme = appearance;
  document.documentElement.style.colorScheme = appearance;
  const canvas = getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim();
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => meta.setAttribute('content', canvas));
}

function subscribe(callback: () => void) {
  const query = matchMedia('(prefers-color-scheme: dark)');
  const update = () => { syncDocument(); callback(); };
  const storage = (event: StorageEvent) => {
    if (event.key === storageKey || event.key === null) {
      volatilePreference = null;
      update();
    }
  };
  query.addEventListener('change', update);
  window.addEventListener('akarin-theme-change', update);
  window.addEventListener('storage', storage);
  return () => {
    query.removeEventListener('change', update);
    window.removeEventListener('akarin-theme-change', update);
    window.removeEventListener('storage', storage);
  };
}

const ThemeContext = createContext<{ preference: Preference; select: (value: Preference) => void }>({ preference: 'system', select: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribe, snapshot, () => 'system:light');
  const [selected, appearance] = state.split(':') as [Preference, 'light' | 'dark'];

  useEffect(syncDocument, [state]);

  function select(value: Preference) {
    volatilePreference = value;
    try { localStorage.setItem(storageKey, value); } catch {}
    window.dispatchEvent(new Event('akarin-theme-change'));
  }

  return (
    <ThemeContext.Provider value={{ preference: selected, select }}>
      <div data-theme={appearance} data-style="neutral">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useAppearance() {
  return useContext(ThemeContext);
}
