import { useLanguage } from "@/i18n/LanguageContext";

export function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto max-w-6xl px-4 py-5 text-center text-sm text-muted-foreground">
        <p className="font-semibold text-foreground">{t.appName}</p>
        <p className="mt-1">{t.footer.note}</p>
      </div>
    </footer>
  );
}
