'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from 'react';
import { useRouter } from 'next/navigation';
import { projectById, storyById } from '@/lib/site-data';

const STORAGE_KEY = 'span-review-reading-list-v1';
const SAVED_CHANGE_EVENT = 'span-review-saved-change';

type SavedContextValue = {
  saved: string[];
  toggleSaved: (key: string) => void;
  isSaved: (key: string) => boolean;
};

const SavedContext = createContext<SavedContextValue>({
  saved: [],
  toggleSaved: () => {},
  isSaved: () => false,
});

function sanitizeSaved(raw: string | null): string[] {
  try {
    const items = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(items)) return [];
    return items.filter(
      (key): key is string =>
        typeof key === 'string' &&
        (key.startsWith('project/')
          ? Boolean(projectById[key.slice(8)])
          : key.startsWith('story/') && Boolean(storyById[key.slice(6)])),
    );
  } catch {
    return [];
  }
}

let cachedRaw: string | null = null;
let cachedList: string[] = [];
const EMPTY_SAVED: string[] = [];

function getSnapshot(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== cachedRaw) {
      cachedRaw = raw;
      cachedList = sanitizeSaved(raw);
    }
    return cachedList;
  } catch {
    return cachedList;
  }
}

function getServerSnapshot(): string[] {
  return EMPTY_SAVED;
}

function subscribe(callback: () => void): () => void {
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY || e.key === null) callback();
  };
  window.addEventListener('storage', onStorage);
  window.addEventListener(SAVED_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', onStorage);
    window.removeEventListener(SAVED_CHANGE_EVENT, callback);
  };
}

export function SavedProvider({ children }: { children: React.ReactNode }) {
  const saved = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [toast, setToast] = useState('');
  const [toastOpen, setToastOpen] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;
    if (hash.startsWith('#/')) {
      const target = hash.slice(1);
      router.replace(target === '/main' ? '/' : target);
    }
  }, [router]);

  const announce = useCallback((message: string) => {
    setToast(message);
    setToastOpen(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastOpen(false), 2000);
  }, []);

  const toggleSaved = useCallback(
    (key: string) => {
      const prev = getSnapshot();
      const adding = !prev.includes(key);
      const next = adding ? [...prev, key] : prev.filter((k) => k !== key);
      let persisted = true;
      try {
        const serialized = JSON.stringify(next);
        localStorage.setItem(STORAGE_KEY, serialized);
        cachedRaw = serialized;
        cachedList = next;
      } catch {
        cachedList = next;
        persisted = false;
      }
      window.dispatchEvent(new Event(SAVED_CHANGE_EVENT));
      announce(
        adding
          ? persisted
            ? 'Added to your saved articles'
            : 'Saved for this visit'
          : 'Removed from saved articles',
      );
    },
    [announce],
  );

  const isSaved = useCallback((key: string) => saved.includes(key), [saved]);

  const value = useMemo(
    () => ({ saved, toggleSaved, isSaved }),
    [saved, toggleSaved, isSaved],
  );

  return (
    <SavedContext.Provider value={value}>
      {children}
      <div className={`toast${toastOpen ? ' show' : ''}`} role="status" id="toast">
        {toast}
      </div>
    </SavedContext.Provider>
  );
}

export function useSaved() {
  return useContext(SavedContext);
}
