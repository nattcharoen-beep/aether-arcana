"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import type { Locale } from "@/lib/locales/types";

export type PlanId =
  | "free"
  | "single-question"
  | "monthly-orbit"
  | "quarterly-eclipse"
  | "solstice-biannual"
  | "astral-annual";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  isDemo: boolean;
}

export interface SavedReadingCardItem {
  id: number;
  roman: string;
  name: string;
  isReversed: boolean;
  positionLabel: string;
}

export interface SavedReadingEntry {
  id: string;
  createdAt: string;
  question: string;
  lang: Locale;
  spreadMode: 1 | 3;
  headline: string;
  synthesis: string;
  reflectionQuestion: string;
  cards: SavedReadingCardItem[];
}

export interface CookiePreferences {
  necessary: true;
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
  consentedAt: string | null;
}

interface RegisteredAccount {
  email: string;
  name: string;
  passwordHash: string;
}

interface PersistedSessionState {
  user: DemoUser | null;
  registeredAccounts: Record<string, RegisteredAccount>;
  planId: PlanId;
  dailyDateKey: string;
  freeCreditsRemaining: number;
  bonusCredits: number;
  savedReadings: SavedReadingEntry[];
  cookiePreferences: CookiePreferences;
}

const SESSION_STORAGE_KEY = "aether_arcana_session_v1";
const DAILY_FREE_CREDITS = 2;
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const VALID_PLAN_IDS: ReadonlySet<PlanId> = new Set<PlanId>([
  "free",
  "single-question",
  "monthly-orbit",
  "quarterly-eclipse",
  "solstice-biannual",
  "astral-annual",
]);

function getTodayDateKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parsePlanId(value: unknown): PlanId {
  if (typeof value === "string" && VALID_PLAN_IDS.has(value as PlanId)) {
    return value as PlanId;
  }
  return "free";
}

function parseFreeCredits(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.min(DAILY_FREE_CREDITS, Math.floor(value));
  }
  return DAILY_FREE_CREDITS;
}

function parseBonusCredits(value: unknown): number {
  if (typeof value === "number" && Number.isFinite(value) && value >= 0) {
    return Math.floor(value);
  }
  return 0;
}

function isValidSavedCard(value: unknown): value is SavedReadingCardItem {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.id === "number" &&
    Number.isFinite(value.id) &&
    typeof value.roman === "string" &&
    typeof value.name === "string" &&
    typeof value.isReversed === "boolean" &&
    typeof value.positionLabel === "string"
  );
}

function isValidSavedReading(value: unknown): value is SavedReadingEntry {
  if (!isPlainObject(value)) return false;
  return (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.createdAt === "string" &&
    typeof value.question === "string" &&
    (value.lang === "th" || value.lang === "en" || value.lang === "zh") &&
    (value.spreadMode === 1 || value.spreadMode === 3) &&
    typeof value.headline === "string" &&
    typeof value.synthesis === "string" &&
    typeof value.reflectionQuestion === "string" &&
    Array.isArray(value.cards) &&
    value.cards.every(isValidSavedCard)
  );
}

function parseUser(value: unknown): DemoUser | null {
  if (!isPlainObject(value)) return null;
  if (
    typeof value.id === "string" &&
    value.id.length > 0 &&
    typeof value.name === "string" &&
    value.name.length > 0 &&
    typeof value.email === "string" &&
    value.email.length > 0 &&
    typeof value.isDemo === "boolean"
  ) {
    return {
      id: value.id,
      name: value.name,
      email: value.email,
      isDemo: value.isDemo,
    };
  }
  return null;
}

function parseRegisteredAccounts(value: unknown): Record<string, RegisteredAccount> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, RegisteredAccount> = {};
  for (const [key, entry] of Object.entries(value)) {
    if (
      isPlainObject(entry) &&
      typeof entry.email === "string" &&
      entry.email.length > 0 &&
      typeof entry.name === "string" &&
      entry.name.length > 0 &&
      typeof entry.passwordHash === "string" &&
      entry.passwordHash.length > 0
    ) {
      result[key.toLowerCase()] = {
        email: entry.email,
        name: entry.name,
        passwordHash: entry.passwordHash,
      };
    }
  }
  return result;
}

function parseCookiePreferences(value: unknown): CookiePreferences {
  if (!isPlainObject(value)) {
    return {
      necessary: true,
      preferences: true,
      analytics: false,
      marketing: false,
      consentedAt: null,
    };
  }
  return {
    necessary: true,
    preferences: typeof value.preferences === "boolean" ? value.preferences : true,
    analytics: typeof value.analytics === "boolean" ? value.analytics : false,
    marketing: typeof value.marketing === "boolean" ? value.marketing : false,
    consentedAt: typeof value.consentedAt === "string" ? value.consentedAt : null,
  };
}

function hashLocalCredential(emailLower: string, password: string): string {
  const input = `aether-arcana-v1:${emailLower}:${password}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x9e3779b9;
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    h1 ^= code;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= code + ((i + 1) * 31);
    h2 = Math.imul(h2, 0x85ebca6b);
  }
  return `v1-${(h1 >>> 0).toString(16).padStart(8, "0")}-${(h2 >>> 0)
    .toString(16)
    .padStart(8, "0")}`;
}

function createDefaultState(): PersistedSessionState {
  return {
    user: null,
    registeredAccounts: {},
    planId: "free",
    dailyDateKey: getTodayDateKey(),
    freeCreditsRemaining: DAILY_FREE_CREDITS,
    bonusCredits: 0,
    savedReadings: [],
    cookiePreferences: {
      necessary: true,
      preferences: true,
      analytics: false,
      marketing: false,
      consentedAt: null,
    },
  };
}

function isUnlimitedPlan(planId: PlanId): boolean {
  return (
    planId === "monthly-orbit" ||
    planId === "quarterly-eclipse" ||
    planId === "solstice-biannual" ||
    planId === "astral-annual"
  );
}

interface SessionContextValue {
  hydrated: boolean;
  user: DemoUser | null;
  planId: PlanId;
  isUnlimited: boolean;
  maxQuestionChars: number;
  freeCreditsRemaining: number;
  bonusCredits: number;
  totalAvailableCredits: number;
  canDraw: boolean;
  savedReadings: SavedReadingEntry[];
  cookiePreferences: CookiePreferences;
  isCookieModalOpen: boolean;
  consumeReadingCredit: () => boolean;
  saveReading: (entry: Omit<SavedReadingEntry, "id" | "createdAt">) => SavedReadingEntry;
  deleteReading: (id: string) => void;
  clearReadings: () => void;
  signIn: (email: string, password: string) => { ok: boolean; errorType?: "required" | "invalid" };
  signInDemo: () => void;
  register: (
    name: string,
    email: string,
    password: string
  ) => { ok: boolean; errorType?: "required" | "invalid" };
  signOut: () => void;
  activatePlan: (planId: PlanId) => void;
  updateCookiePreferences: (prefs: {
    preferences: boolean;
    analytics: boolean;
    marketing?: boolean;
  }) => void;
  openCookieModal: () => void;
  closeCookieModal: () => void;
}

const SessionContext = createContext<SessionContextValue | null>(null);

export function MotionReducedConfig({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedSessionState>(() => createDefaultState());
  const [hydrated, setHydrated] = useState(false);
  const [todayKey, setTodayKey] = useState<string>(() => getTodayDateKey());
  const [isCookieModalOpen, setIsCookieModalOpen] = useState(false);

  const persist = useCallback(
    (updater: (prev: PersistedSessionState) => PersistedSessionState) => {
      setState((prev) => {
        const next = updater(prev);
        try {
          window.localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage errors
        }
        return next;
      });
    },
    []
  );

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SESSION_STORAGE_KEY);
      const today = getTodayDateKey();
      setTodayKey(today);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isPlainObject(parsed)) {
          const storedDateKey =
            typeof parsed.dailyDateKey === "string" &&
            DATE_KEY_PATTERN.test(parsed.dailyDateKey)
              ? parsed.dailyDateKey
              : today;
          const isSameDay = storedDateKey === today;
          const validatedReadings = Array.isArray(parsed.savedReadings)
            ? parsed.savedReadings.filter(isValidSavedReading).slice(0, 50)
            : [];

          setState({
            user: parseUser(parsed.user),
            registeredAccounts: parseRegisteredAccounts(parsed.registeredAccounts),
            planId: parsePlanId(parsed.planId),
            dailyDateKey: today,
            freeCreditsRemaining: isSameDay
              ? parseFreeCredits(parsed.freeCreditsRemaining)
              : DAILY_FREE_CREDITS,
            bonusCredits: parseBonusCredits(parsed.bonusCredits),
            savedReadings: validatedReadings,
            cookiePreferences: parseCookiePreferences(parsed.cookiePreferences),
          });
        }
      }
    } catch {
      // Ignore malformed storage
    } finally {
      setHydrated(true);
    }
  }, []);

  // Keep todayKey reactive for tabs left open across local midnight
  useEffect(() => {
    const syncDateKey = () => {
      const current = getTodayDateKey();
      setTodayKey((prev) => (prev === current ? prev : current));
    };

    const handleVisibility = () => {
      if (document.visibilityState === "visible") {
        syncDateKey();
      }
    };

    window.addEventListener("focus", syncDateKey);
    document.addEventListener("visibilitychange", handleVisibility);
    const intervalId = window.setInterval(syncDateKey, 60_000);

    return () => {
      window.removeEventListener("focus", syncDateKey);
      document.removeEventListener("visibilitychange", handleVisibility);
      window.clearInterval(intervalId);
    };
  }, []);

  // Roll over persisted daily credits immediately when date changes
  useEffect(() => {
    if (!hydrated) return;
    if (state.dailyDateKey !== todayKey) {
      persist((prev) =>
        prev.dailyDateKey === todayKey
          ? prev
          : {
              ...prev,
              dailyDateKey: todayKey,
              freeCreditsRemaining: DAILY_FREE_CREDITS,
            }
      );
    }
  }, [hydrated, state.dailyDateKey, todayKey, persist]);

  const isUnlimited = isUnlimitedPlan(state.planId);
  const maxQuestionChars = isUnlimited
    ? 3000
    : state.planId === "single-question"
    ? 1500
    : 500;

  const effectiveFreeRemaining =
    state.dailyDateKey === todayKey
      ? state.freeCreditsRemaining
      : DAILY_FREE_CREDITS;
  const totalAvailableCredits = isUnlimited
    ? 999
    : effectiveFreeRemaining + state.bonusCredits;
  const canDraw = isUnlimited || totalAvailableCredits > 0;

  const consumeReadingCredit = (): boolean => {
    if (isUnlimited) return true;
    const today = getTodayDateKey();
    setTodayKey(today);
    const currentFree =
      state.dailyDateKey === today
        ? state.freeCreditsRemaining
        : DAILY_FREE_CREDITS;
    if (currentFree + state.bonusCredits <= 0) {
      return false;
    }

    persist((prev) => {
      const freeNow =
        prev.dailyDateKey === today
          ? prev.freeCreditsRemaining
          : DAILY_FREE_CREDITS;
      if (freeNow > 0) {
        return {
          ...prev,
          dailyDateKey: today,
          freeCreditsRemaining: freeNow - 1,
        };
      }
      if (prev.bonusCredits > 0) {
        return {
          ...prev,
          dailyDateKey: today,
          bonusCredits: prev.bonusCredits - 1,
        };
      }
      return prev;
    });
    return true;
  };

  const saveReading = (
    entry: Omit<SavedReadingEntry, "id" | "createdAt">
  ): SavedReadingEntry => {
    const newEntry: SavedReadingEntry = {
      ...entry,
      id: `arcana-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
    };
    persist((prev) => ({
      ...prev,
      savedReadings: [newEntry, ...prev.savedReadings].slice(0, 50),
    }));
    return newEntry;
  };

  const deleteReading = (id: string) => {
    persist((prev) => ({
      ...prev,
      savedReadings: prev.savedReadings.filter((item) => item.id !== id),
    }));
  };

  const clearReadings = () => {
    persist((prev) => ({
      ...prev,
      savedReadings: [],
    }));
  };

  const signIn = (
    email: string,
    password: string
  ): { ok: boolean; errorType?: "required" | "invalid" } => {
    const cleanEmail = email.trim();
    if (!cleanEmail || !password.trim()) {
      return { ok: false, errorType: "required" };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || password.length < 6) {
      return { ok: false, errorType: "invalid" };
    }

    const emailKey = cleanEmail.toLowerCase();
    const registered = state.registeredAccounts[emailKey];
    if (registered) {
      const candidateHash = hashLocalCredential(emailKey, password);
      if (registered.passwordHash !== candidateHash) {
        return { ok: false, errorType: "invalid" };
      }
    }

    const fallbackName = cleanEmail.split("@")[0] || "Seeker";
    persist((prev) => {
      const account = prev.registeredAccounts[emailKey];
      const resolvedName =
        account?.name ??
        (prev.user?.email.toLowerCase() === emailKey && prev.user?.name
          ? prev.user.name
          : fallbackName);

      return {
        ...prev,
        user: {
          id: `user-${Date.now()}`,
          name: resolvedName,
          email: account?.email ?? cleanEmail,
          isDemo: true,
        },
      };
    });
    return { ok: true };
  };

  const signInDemo = () => {
    persist((prev) => ({
      ...prev,
      user: {
        id: "demo-seeker",
        name: "Astral Seeker",
        email: "seeker@aether-arcana.studio",
        isDemo: true,
      },
    }));
  };

  const register = (
    name: string,
    email: string,
    password: string
  ): { ok: boolean; errorType?: "required" | "invalid" } => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    if (!cleanName || !cleanEmail || !password.trim()) {
      return { ok: false, errorType: "required" };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || password.length < 6) {
      return { ok: false, errorType: "invalid" };
    }

    const emailKey = cleanEmail.toLowerCase();
    const passwordHash = hashLocalCredential(emailKey, password);

    persist((prev) => ({
      ...prev,
      user: {
        id: `user-${Date.now()}`,
        name: cleanName,
        email: cleanEmail,
        isDemo: true,
      },
      registeredAccounts: {
        ...prev.registeredAccounts,
        [emailKey]: {
          email: cleanEmail,
          name: cleanName,
          passwordHash,
        },
      },
    }));
    return { ok: true };
  };

  const signOut = () => {
    persist((prev) => ({
      ...prev,
      user: null,
    }));
  };

  const activatePlan = (planId: PlanId) => {
    const safePlanId = parsePlanId(planId);
    persist((prev) => ({
      ...prev,
      planId: safePlanId,
      bonusCredits:
        safePlanId === "single-question" ? prev.bonusCredits + 1 : prev.bonusCredits,
    }));
  };

  const updateCookiePreferences = (prefs: {
    preferences: boolean;
    analytics: boolean;
    marketing?: boolean;
  }) => {
    persist((prev) => ({
      ...prev,
      cookiePreferences: {
        necessary: true,
        preferences: Boolean(prefs.preferences),
        analytics: Boolean(prefs.analytics),
        marketing: Boolean(prefs.marketing),
        consentedAt: new Date().toISOString(),
      },
    }));
    setIsCookieModalOpen(false);
  };

  return (
    <SessionContext.Provider
      value={{
        hydrated,
        user: state.user,
        planId: state.planId,
        isUnlimited,
        maxQuestionChars,
        freeCreditsRemaining: effectiveFreeRemaining,
        bonusCredits: state.bonusCredits,
        totalAvailableCredits,
        canDraw,
        savedReadings: state.savedReadings,
        cookiePreferences: state.cookiePreferences,
        isCookieModalOpen,
        consumeReadingCredit,
        saveReading,
        deleteReading,
        clearReadings,
        signIn,
        signInDemo,
        register,
        signOut,
        activatePlan,
        updateCookiePreferences,
        openCookieModal: () => setIsCookieModalOpen(true),
        closeCookieModal: () => setIsCookieModalOpen(false),
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession(): SessionContextValue {
  const ctx = useContext(SessionContext);
  if (!ctx) {
    throw new Error("useSession must be used inside SessionProvider");
  }
  return ctx;
}
