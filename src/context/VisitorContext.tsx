import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import { STUDIO_PROJECTS } from '../data/studioData';
import { extractDisplayName } from '../lib/validation';

const VISITOR_NAME_KEY = 'yassin_projects_visitor_name';
const VISITOR_RAW_KEY = 'yassin_projects_visitor_raw_input';
const VISITOR_SAVED_PROJECTS_KEY = 'yassin_projects_saved_projects';

interface VisitorContextValue {
  visitorName: string | null;
  savedProjectSlugs: string[];
  enterSpace: (rawInput: string) => string;
  updateVisitorName: (rawInput: string) => string;
  toggleSavedProject: (slug: string) => void;
  logout: () => void;
}

const VisitorContext = createContext<VisitorContextValue | undefined>(undefined);

function safeReadStorage(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeWriteStorage(key: string, value: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

function safeRemoveStorage(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Ignore storage errors
  }
}

export function VisitorProvider({ children }: { children: ReactNode }) {
  const [visitorName, setVisitorName] = useState<string | null>(() => {
    const saved = safeReadStorage(VISITOR_NAME_KEY);
    return saved && saved.trim().length > 0 ? saved.trim() : null;
  });

  const [savedProjectSlugs, setSavedProjectSlugs] = useState<string[]>(() => {
    const raw = safeReadStorage(VISITOR_SAVED_PROJECTS_KEY);
    if (!raw) return [];
    const validSlugs = new Set(STUDIO_PROJECTS.map((project) => project.slug));
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string' && validSlugs.has(item))
        : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === VISITOR_NAME_KEY) {
        setVisitorName(event.newValue?.trim() || null);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const enterSpace = useCallback((rawInput: string): string => {
    const { displayName, error } = extractDisplayName(rawInput, TRANSLATIONS.en.welcome);
    if (error || !displayName) {
      throw new Error(error ?? 'Invalid input');
    }
    safeWriteStorage(VISITOR_NAME_KEY, displayName);
    safeWriteStorage(VISITOR_RAW_KEY, rawInput.trim());
    setVisitorName(displayName);
    return displayName;
  }, []);

  const updateVisitorName = useCallback((rawInput: string): string => {
    const { displayName, error } = extractDisplayName(rawInput, TRANSLATIONS.en.welcome);
    if (error || !displayName) {
      throw new Error(error ?? 'Invalid input');
    }
    safeWriteStorage(VISITOR_NAME_KEY, displayName);
    safeWriteStorage(VISITOR_RAW_KEY, rawInput.trim());
    setVisitorName(displayName);
    return displayName;
  }, []);

  const toggleSavedProject = useCallback((slug: string) => {
    setSavedProjectSlugs((prev) => {
      const exists = prev.includes(slug);
      const next = exists ? prev.filter((item) => item !== slug) : [...prev, slug];
      safeWriteStorage(VISITOR_SAVED_PROJECTS_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    safeRemoveStorage(VISITOR_NAME_KEY);
    safeRemoveStorage(VISITOR_RAW_KEY);
    setVisitorName(null);
  }, []);

  return (
    <VisitorContext.Provider
      value={{
        visitorName,
        savedProjectSlugs,
        enterSpace,
        updateVisitorName,
        toggleSavedProject,
        logout,
      }}
    >
      {children}
    </VisitorContext.Provider>
  );
}

export function useVisitor(): VisitorContextValue {
  const ctx = useContext(VisitorContext);
  if (!ctx) {
    throw new Error('useVisitor must be used inside VisitorProvider');
  }
  return ctx;
}
