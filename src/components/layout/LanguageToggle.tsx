"use client";

import { Languages } from "lucide-react";
import { useApp } from "@/context/AppContext";

export function LanguageToggle({ compact = false }: { compact?: boolean }) {
  const { language, setLanguage, showToast } = useApp();

  const handleSelect = (lang: "en" | "hi") => {
    if (lang === language) return;
    setLanguage(lang);
    showToast(
      lang === "hi"
        ? "भाषा हिन्दी (UI पूर्वावलोकन) पर सेट की गई"
        : "Language switched to English"
    );
  };

  return (
    <div
      role="group"
      aria-label="Select display language"
      className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5 text-xs font-semibold"
    >
      {!compact && (
        <Languages
          className="ml-1.5 mr-1 h-3.5 w-3.5 text-slate-500"
          aria-hidden="true"
        />
      )}
      <button
        type="button"
        onClick={() => handleSelect("en")}
        aria-pressed={language === "en"}
        className={`rounded-lg px-2 py-1 transition-colors cursor-pointer ${
          language === "en"
            ? "bg-[#08547A] text-white shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => handleSelect("hi")}
        aria-pressed={language === "hi"}
        className={`rounded-lg px-2 py-1 transition-colors cursor-pointer ${
          language === "hi"
            ? "bg-[#08547A] text-white shadow-xs"
            : "text-slate-600 hover:text-slate-900"
        }`}
      >
        हिन्दी
      </button>
    </div>
  );
}
