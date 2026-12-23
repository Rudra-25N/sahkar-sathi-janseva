import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/i18n/LanguageContext";

const NAV = [
  { to: "/", key: "home" },
  { to: "/chatbot", key: "chatbot" },
  { to: "/laws", key: "laws" },
  { to: "/schemes", key: "schemes" },
  { to: "/crop-insurance", key: "insurance" },
  { to: "/financial-literacy", key: "finance" },
  { to: "/grievance", key: "grievance" },
  { to: "/voice", key: "voice" },
] as const;

const linkClass =
  "rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent";
const activeClass = "bg-accent text-primary";

export function SiteHeader() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => setOpen(false)}>
          <Logo className="size-9 shrink-0 text-primary" />
          <span className="truncate text-base font-bold text-primary sm:text-lg">{t.appName}</span>
        </Link>
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher />
          <button
            type="button"
            className="inline-flex size-9 cursor-pointer items-center justify-center rounded-md border border-border lg:hidden"
            aria-label={t.menu}
            aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <nav className="hidden border-t border-border lg:block">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-1 px-4 py-1.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={linkClass}
              activeProps={{ className: activeClass }}
              activeOptions={{ exact: true }}
            >
              {t.nav[item.key]}
            </Link>
          ))}
        </div>
      </nav>

      {open && (
        <nav className="border-t border-border lg:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-2">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={linkClass}
                activeProps={{ className: activeClass }}
                activeOptions={{ exact: true }}
                onClick={() => setOpen(false)}
              >
                {t.nav[item.key]}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
