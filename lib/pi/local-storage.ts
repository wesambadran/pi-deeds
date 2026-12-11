"use client";

/**
 * ============================================================
 * PI BROWSER LOCAL STORAGE SUPPORT
 * ============================================================
 * Whitelisted Pi Browser apps can persist small pieces of state
 * (user preferences, session state, disclaimer consent) directly
 * on-device via the Pi SDK's local storage bridge. This keeps
 * data on the user's phone (works smoothly across iOS and
 * Android) and avoids server infrastructure for non-critical
 * state. We wrap `window.Pi.NativeFeaturesList` /
 * `window.Pi.nativeFeaturesList` capability check + native
 * storage bridge exposed by the Pi SDK, and transparently fall
 * back to the browser's own localStorage when running outside
 * the Pi Browser (e.g. local development).
 */

declare global {
  interface Window {
    Pi?: any;
  }
}

const NAMESPACE = "deeds_app";

function namespacedKey(key: string): string {
  return `${NAMESPACE}:${key}`;
}

function hasPiLocalStorage(): boolean {
  try {
    return (
      typeof window !== "undefined" &&
      typeof window.Pi !== "undefined" &&
      typeof window.Pi.nativeFeaturesList === "function"
    );
  } catch {
    return false;
  }
}

/** Reads a value. Tries Pi Browser's native storage first, falls back to localStorage. */
export async function piStorageGet<T = unknown>(key: string): Promise<T | null> {
  if (typeof window === "undefined") return null;

  try {
    if (hasPiLocalStorage() && typeof window.Pi.getLocalItem === "function") {
      const raw = await window.Pi.getLocalItem(namespacedKey(key));
      return raw ? (JSON.parse(raw) as T) : null;
    }
  } catch {
    // fall through to localStorage fallback
  }

  try {
    const raw = window.localStorage.getItem(namespacedKey(key));
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

/** Writes a value. Tries Pi Browser's native storage first, falls back to localStorage. */
export async function piStorageSet<T = unknown>(key: string, value: T): Promise<void> {
  if (typeof window === "undefined") return;
  const serialized = JSON.stringify(value);

  try {
    if (hasPiLocalStorage() && typeof window.Pi.setLocalItem === "function") {
      await window.Pi.setLocalItem(namespacedKey(key), serialized);
      return;
    }
  } catch {
    // fall through to localStorage fallback
  }

  try {
    window.localStorage.setItem(namespacedKey(key), serialized);
  } catch {
    // storage unavailable (private mode, quota) — silently no-op
  }
}

export async function piStorageRemove(key: string): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    if (hasPiLocalStorage() && typeof window.Pi.removeLocalItem === "function") {
      await window.Pi.removeLocalItem(namespacedKey(key));
      return;
    }
  } catch {
    // fall through
  }
  try {
    window.localStorage.removeItem(namespacedKey(key));
  } catch {
    // no-op
  }
}

// ---- Typed convenience helpers for common app state ----

export interface DisclaimerConsent {
  accepted: boolean;
  version: string;
  acceptedAt: string; // ISO timestamp
}

const CONSENT_KEY = "disclaimer_consent";
const PREFERENCES_KEY = "user_preferences";
const SESSION_CACHE_KEY = "session_cache";

export async function getDisclaimerConsent(): Promise<DisclaimerConsent | null> {
  return piStorageGet<DisclaimerConsent>(CONSENT_KEY);
}

export async function setDisclaimerConsent(version: string): Promise<void> {
  await piStorageSet<DisclaimerConsent>(CONSENT_KEY, {
    accepted: true,
    version,
    acceptedAt: new Date().toISOString(),
  });
}

export interface UserPreferences {
  language?: "en" | "ar";
  theme?: "light" | "dark" | "system";
  defaultCountry?: string;
  defaultCity?: string;
}

export async function getUserPreferences(): Promise<UserPreferences | null> {
  return piStorageGet<UserPreferences>(PREFERENCES_KEY);
}

export async function setUserPreferences(prefs: UserPreferences): Promise<void> {
  const existing = (await getUserPreferences()) || {};
  await piStorageSet<UserPreferences>(PREFERENCES_KEY, { ...existing, ...prefs });
}

export interface SessionCache {
  lastRoute?: string;
  draftListing?: Record<string, unknown>;
}

export async function getSessionCache(): Promise<SessionCache | null> {
  return piStorageGet<SessionCache>(SESSION_CACHE_KEY);
}

export async function setSessionCache(cache: SessionCache): Promise<void> {
  const existing = (await getSessionCache()) || {};
  await piStorageSet<SessionCache>(SESSION_CACHE_KEY, { ...existing, ...cache });
}

export async function clearSessionCache(): Promise<void> {
  await piStorageRemove(SESSION_CACHE_KEY);
}
