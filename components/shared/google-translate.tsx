"use client";

import { useEffect, useRef, useCallback, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Supported languages ───────────────────────────────────────────────────────
export const LANGS = [
  { code: "en",    label: "English",    flag: "🇬🇧" },
  { code: "es",    label: "Español",    flag: "🇪🇸" },
  { code: "fr",    label: "Français",   flag: "🇫🇷" },
  { code: "de",    label: "Deutsch",    flag: "🇩🇪" },
  { code: "it",    label: "Italiano",   flag: "🇮🇹" },
  { code: "pt",    label: "Português",  flag: "🇵🇹" },
  { code: "ar",    label: "العربية",    flag: "🇸🇦" },
  { code: "zh-CN", label: "中文",        flag: "🇨🇳" },
  { code: "ru",    label: "Русский",    flag: "🇷🇺" },
  { code: "tr",    label: "Türkçe",     flag: "🇹🇷" },
  { code: "nl",    label: "Nederlands", flag: "🇳🇱" },
] as const;

export type LangCode = (typeof LANGS)[number]["code"];

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate: {
        TranslateElement: new (opts: {
          pageLanguage: string;
          includedLanguages?: string;
          layout?: number;
          autoDisplay?: boolean;
        }, id: string) => void;
      };
    };
  }
}

// ─── Helpers ───────────────────────────────────────────────────────────────────
function triggerWidgetTranslate(langCode: string): boolean {
  const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (!select) return false;
  select.value = langCode;
  select.dispatchEvent(new Event("change", { bubbles: true }));
  return true;
}

export function setGoogleTranslateLanguage(langCode: LangCode) {
  if (langCode === "en") {
    document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=.${location.hostname};`;
    location.reload();
    return;
  }

  const value = `/en/${langCode}`;
  const done = triggerWidgetTranslate(langCode);

  document.cookie = `googtrans=${value}; path=/`;
  document.cookie = `googtrans=${value}; path=/; domain=.${location.hostname};`;

  if (!done) location.reload();
}

export function getActiveLang(): LangCode {
  const match = document.cookie.split("; ").find(r => r.startsWith("googtrans="));
  if (!match) return "en";
  const parts = match.split("=")[1]?.split("/");
  return (parts?.[2] as LangCode) ?? "en";
}

// ─── Provider — mounts once, hides all Google UI chrome ───────────────────────
export function GoogleTranslateProvider() {
  const pathname    = usePathname();
  const initialised = useRef(false);

  useEffect(() => {
    const SELECTORS = [
      ".goog-te-banner-frame",
      ".goog-te-gadget",
      ".skiptranslate",
      "#goog-gt-tt",
      ".goog-te-balloon-frame",
    ];

    const killUI = () => {
      SELECTORS.forEach(sel => {
        document.querySelectorAll<HTMLElement>(sel).forEach(el => {
          if (el.id === "goog-translate-container") return;
          el.style.setProperty("display", "none", "important");
          el.style.setProperty("height", "0", "important");
          el.style.setProperty("overflow", "hidden", "important");
        });
      });
      if (document.body.style.top) document.body.style.top = "";
    };

    killUI();
    const obs = new MutationObserver(killUI);
    obs.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style", "class"],
    });
    return () => obs.disconnect();
  }, []);

  const reapply = useCallback(() => {
    const match = document.cookie.split("; ").find(r => r.startsWith("googtrans="));
    if (!match) return;
    const parts = match.split("=")[1]?.split("/");
    const lang = parts?.[2];
    if (!lang || lang === "en") return;
    setTimeout(() => triggerWidgetTranslate(lang), 150);
  }, []);

  useEffect(() => {
    if (initialised.current) return;
    initialised.current = true;

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement(
        {
          pageLanguage: "en",
          includedLanguages: LANGS.map(l => l.code).join(","),
          layout: 0,
          autoDisplay: false,
        },
        "goog-translate-container",
      );
    };

    if (!document.getElementById("goog-translate-script")) {
      const s = document.createElement("script");
      s.id    = "goog-translate-script";
      s.src   = "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      s.async = true;
      s.onload = () => setTimeout(reapply, 500);
      document.body.appendChild(s);
    }
  }, [reapply]);

  useEffect(() => { reapply(); }, [pathname, reapply]);

  return <div id="goog-translate-container" className="sr-only" aria-hidden="true" />;
}

// ─── Language Picker — drop-in for the navbar ──────────────────────────────────
export function LanguagePicker({ className }: { className?: string }) {
  const [open, setOpen]           = useState(false);
  const [activeLang, setActiveLang] = useState<LangCode>("en");

  useEffect(() => {
    setActiveLang(getActiveLang());
  }, []);

  const current = LANGS.find(l => l.code === activeLang);

  return (
    <div className={cn("relative", className)}>
      <button
        onClick={() => setOpen(o => !o)}
        className="flex items-center gap-1.5 bg-black/5 dark:bg-white/10 px-3 py-1 rounded-full text-xs font-medium hover:bg-black/10 dark:hover:bg-white/15 transition-colors"
        aria-label="Select language"
      >
        <Globe size={12} strokeWidth={1.5} />
        <span>{current?.flag ?? "🌐"}</span>
        <span className="uppercase">{activeLang === "zh-CN" ? "ZH" : activeLang.toUpperCase()}</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              className="absolute right-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-xl border border-black/10 dark:border-white/10 bg-white dark:bg-zinc-900 shadow-xl"
              initial={{ opacity: 0, y: -8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.96 }}
              transition={{ duration: 0.15 }}
            >
              <div className="max-h-72 overflow-y-auto py-1">
                {LANGS.map(lang => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setActiveLang(lang.code);
                      setGoogleTranslateLanguage(lang.code);
                      setOpen(false);
                    }}
                    className={cn(
                      "flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-[12px] transition-colors hover:bg-[#a3ff00]/10 hover:text-[#76B900] dark:hover:text-[#a3ff00]",
                      activeLang === lang.code && "bg-[#a3ff00]/10 text-[#76B900] dark:text-[#a3ff00] font-semibold",
                    )}
                  >
                    <span>{lang.flag}</span>
                    <span>{lang.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
