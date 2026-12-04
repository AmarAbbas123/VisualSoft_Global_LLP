"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export type SupportedLang = "en" | "ar";

export interface LanguageOption {
  code: SupportedLang;
  label: string;
  nativeLabel: string;
  shortLabel: string;
  dir: "ltr" | "rtl";
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English", shortLabel: "EN", dir: "ltr" },
  { code: "ar", label: "Arabic", nativeLabel: "العربية", shortLabel: "العربية", dir: "rtl" },
];

const STORAGE_KEY = "vs_site_lang";

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp("(?:^|; )" + name + "=([^;]*)"));
  return match ? decodeURIComponent(match[1]) : null;
}

function setGoogTransCookie(lang: SupportedLang) {
  if (typeof document === "undefined") return;
  const host = window.location.hostname;
  const expiresPast = "Thu, 01 Jan 1970 00:00:00 GMT";
  const value = lang === "en" ? "/en/en" : `/en/${lang}`;

  // Clear any legacy domain/host cookies first
  document.cookie = `googtrans=; expires=${expiresPast}; path=/`;
  if (host && host.includes(".") && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
    document.cookie = `googtrans=; expires=${expiresPast}; path=/; domain=${host}`;
    document.cookie = `googtrans=; expires=${expiresPast}; path=/; domain=.${host}`;
  }

  if (lang !== "en") {
    document.cookie = `googtrans=${value}; path=/; SameSite=Lax`;
    if (host && host.includes(".") && !/^\d+\.\d+\.\d+\.\d+$/.test(host)) {
      document.cookie = `googtrans=${value}; path=/; domain=.${host}; SameSite=Lax`;
    }
  }
}

export function getSavedLanguage(): SupportedLang {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "ar" || stored === "en") return stored;
  } catch {
    // Ignore storage errors
  }
  const cookieVal = getCookie("googtrans");
  if (cookieVal && cookieVal.endsWith("/ar")) return "ar";
  return "en";
}

export function applyDocumentDirection(lang: SupportedLang) {
  if (typeof document === "undefined") return;
  const opt = SUPPORTED_LANGUAGES.find((l) => l.code === lang) || SUPPORTED_LANGUAGES[0];
  document.documentElement.lang = opt.code;
  document.documentElement.dir = opt.dir;
  document.documentElement.setAttribute("data-site-lang", opt.code);
}

export function switchSiteLanguage(lang: SupportedLang) {
  if (typeof window === "undefined") return;
  const current = getSavedLanguage();
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // Ignore storage errors
  }

  setGoogTransCookie(lang);
  applyDocumentDirection(lang);
  window.dispatchEvent(new CustomEvent("vs-lang-change", { detail: { lang } }));

  if (current !== lang) {
    // Clean reload guarantees 100% full-page translation & zero React DOM reconciliation mismatches
    window.location.reload();
  }
}

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: {
            pageLanguage: string;
            includedLanguages: string;
            autoDisplay: boolean;
          },
          containerId: string
        ) => unknown;
      };
    };
    __vsDomPatchApplied?: boolean;
  }
}

/**
 * Installs a lightweight DOM guard so React reconciliation never throws
 * NotFoundError when Google Translate wraps text nodes inside <font> tags.
 */
function installReactGoogleTranslateDomGuard() {
  if (typeof window === "undefined" || window.__vsDomPatchApplied) return;
  window.__vsDomPatchApplied = true;

  if (typeof Node === "function" && Node.prototype) {
    const originalRemoveChild = Node.prototype.removeChild;
    Node.prototype.removeChild = function <T extends Node>(child: T): T {
      if (child.parentNode !== this) {
        return child;
      }
      return originalRemoveChild.call(this, child) as T;
    };

    const originalInsertBefore = Node.prototype.insertBefore;
    Node.prototype.insertBefore = function <T extends Node>(newNode: T, referenceNode: Node | null): T {
      if (referenceNode && referenceNode.parentNode !== this) {
        return newNode;
      }
      return originalInsertBefore.call(this, newNode, referenceNode) as T;
    };
  }
}

export default function GoogleTranslateProvider() {
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);

  useEffect(() => {
    installReactGoogleTranslateDomGuard();

    const lang = getSavedLanguage();
    applyDocumentDirection(lang);

    // Ensure cookie stays synchronized with saved language
    if (lang !== "en") {
      setGoogTransCookie(lang);
    }

    // Initialize hidden Google Translate element once
    window.googleTranslateElementInit = () => {
      if (window.google?.translate?.TranslateElement) {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: SUPPORTED_LANGUAGES.map((l) => l.code).join(","),
            autoDisplay: false,
          },
          "google_translate_element"
        );
      }
    };

    if (!document.getElementById("vs-google-translate-script")) {
      const script = document.createElement("script");
      script.id = "vs-google-translate-script";
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  // Re-trigger Google Translate cleanly on Next.js App Router client-side navigations when Arabic is active
  useEffect(() => {
    if (prevPathnameRef.current === null) {
      prevPathnameRef.current = pathname;
      return;
    }
    if (prevPathnameRef.current !== pathname) {
      prevPathnameRef.current = pathname;
      const lang = getSavedLanguage();
      applyDocumentDirection(lang);
      if (lang !== "en") {
        setGoogTransCookie(lang);
        const timer = window.setTimeout(() => {
          const combo = document.querySelector<HTMLSelectElement>(".goog-te-combo");
          if (combo) {
            combo.value = lang;
            combo.dispatchEvent(new Event("change"));
          }
        }, 250);
        return () => window.clearTimeout(timer);
      }
    }
  }, [pathname]);

  return <div id="google_translate_element" className="hidden" aria-hidden="true" />;
}
