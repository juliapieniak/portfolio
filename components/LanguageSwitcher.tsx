"use client";

import { locales, useI18n } from "@/lib/i18n";

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();

  return (
    <div role="group" aria-label={t.language.label} className="flex rounded-full border border-ink/15 p-0.5 text-xs font-semibold">
      {locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLocale(l)}
          aria-pressed={locale === l}
          lang={l}
          className={`rounded-full px-2.5 py-1 uppercase transition-colors ${
            locale === l ? "bg-ink text-cream" : "text-muted hover:text-accent"
          }`}
        >
          {l}
        </button>
      ))}
    </div>
  );
}
