"use client";

import React, { useEffect, useRef, useState } from "react";
import { Globe, Check, ChevronDown } from "lucide-react";
import {
  SUPPORTED_LANGUAGES,
  SupportedLang,
  getSavedLanguage,
  switchSiteLanguage,
} from "./GoogleTranslateProvider";

interface LanguageSwitcherProps {
  isDarkSurface?: boolean;
  variant?: "header" | "mobile";
  onSelectComplete?: () => void;
}

export default function LanguageSwitcher({
  isDarkSurface = false,
  variant = "header",
  onSelectComplete,
}: LanguageSwitcherProps) {
  const [lang, setLang] = useState<SupportedLang>("en");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLang(getSavedLanguage());
    const handler = (e: Event) => {
      const custom = e as CustomEvent<{ lang?: SupportedLang }>;
      if (custom.detail?.lang) setLang(custom.detail.lang);
    };
    window.addEventListener("vs-lang-change", handler);
    return () => window.removeEventListener("vs-lang-change", handler);
  }, []);

  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  const currentOption =
    SUPPORTED_LANGUAGES.find((item) => item.code === lang) || SUPPORTED_LANGUAGES[0];

  const handleSelect = (code: SupportedLang) => {
    setOpen(false);
    onSelectComplete?.();
    switchSiteLanguage(code);
  };

  if (variant === "mobile") {
    return (
      <div
        className="notranslate flex items-center justify-between gap-2 rounded-xl border border-neutral-200 bg-neutral-50/80 p-2"
        translate="no"
      >
        <div className="flex items-center gap-2 pl-2 text-xs font-semibold text-neutral-600">
          <Globe className="h-4 w-4 text-brand-blue" />
          <span>Language</span>
        </div>
        <div className="flex items-center gap-1.5">
          {SUPPORTED_LANGUAGES.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                onClick={() => handleSelect(opt.code)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? "bg-brand-blue text-white shadow-sm"
                    : "bg-white text-neutral-700 hover:bg-neutral-100 border border-neutral-200"
                }`}
              >
                {opt.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="notranslate relative" translate="no">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Change website language"
        className={`flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-2 text-[13px] font-semibold transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue ${
          isDarkSurface
            ? "border-white/20 bg-white/10 text-white hover:bg-white/20"
            : "border-neutral-200 bg-neutral-50 text-neutral-800 hover:border-neutral-300 hover:bg-neutral-100"
        }`}
      >
        <Globe className="h-4 w-4 shrink-0" />
        <span>{currentOption.shortLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label="Select language"
          className="absolute right-0 top-full z-50 mt-2 w-40 overflow-hidden rounded-xl border border-neutral-200/90 bg-white p-1.5 shadow-xl"
        >
          {SUPPORTED_LANGUAGES.map((opt) => {
            const active = opt.code === lang;
            return (
              <button
                key={opt.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => handleSelect(opt.code)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#EAF2FF] text-brand-blue font-semibold"
                    : "text-neutral-700 hover:bg-neutral-100"
                }`}
              >
                <span>{opt.nativeLabel}</span>
                {active && <Check className="h-4 w-4 text-brand-blue" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
