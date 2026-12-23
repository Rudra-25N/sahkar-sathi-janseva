import { LANGUAGES, useLanguage } from "@/i18n/LanguageContext";
import { cn } from "@/lib/utils";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();
  return (
    <div
      role="group"
      aria-label={t.languageLabel}
      className={cn("inline-flex rounded-md border border-border bg-card p-0.5", className)}
    >
      {LANGUAGES.map((option) => (
        <button
          key={option.code}
          type="button"
          lang={option.code}
          aria-pressed={lang === option.code}
          onClick={() => setLang(option.code)}
          className={cn(
            "cursor-pointer rounded px-2 py-1.5 text-xs font-medium transition-colors sm:px-3 sm:text-sm",
            lang === option.code
              ? "bg-primary text-primary-foreground"
              : "text-foreground hover:bg-accent",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
