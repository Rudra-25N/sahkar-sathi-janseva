import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  Building2,
  Landmark,
  Lightbulb,
  MessageCircle,
  MessageSquareWarning,
  Mic,
  PiggyBank,
  Sprout,
  Target,
  TriangleAlert,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { HeroIllustration } from "@/components/HeroIllustration";

import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sahkar Saathi | Cooperative help in Gujarati, Hindi and English" },
      {
        name: "description",
        content:
          "Sahkar Saathi is a hackathon prototype that explains cooperative laws, schemes, PMFBY crop insurance and money basics in three languages.",
      },
      { property: "og:title", content: "Sahkar Saathi" },
      {
        property: "og:description",
        content:
          "A simple multilingual assistant for farmers and cooperative society members.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

type ServiceKey = "laws" | "schemes" | "pacs" | "pmfby" | "finance" | "grievance";

const SERVICES: {
  key: ServiceKey;
  to: "/laws" | "/schemes" | "/crop-insurance" | "/financial-literacy" | "/grievance";
  hash?: string;
  icon: LucideIcon;
}[] = [
  { key: "laws", to: "/laws", icon: BookOpen },
  { key: "schemes", to: "/schemes", icon: Landmark },
  { key: "pacs", to: "/schemes", hash: "pacs", icon: Building2 },
  { key: "pmfby", to: "/crop-insurance", icon: Sprout },
  { key: "finance", to: "/financial-literacy", icon: PiggyBank },
  { key: "grievance", to: "/grievance", icon: MessageSquareWarning },
];

function Index() {
  const { t } = useLanguage();
  const x = t.extra.home;
  const serviceText: Record<ServiceKey, string> = {
    laws: t.home.features.laws,
    schemes: t.home.features.schemes,
    pacs: x.pacsService,
    pmfby: t.home.features.insurance,
    finance: t.home.features.finance,
    grievance: t.home.features.grievance,
  };
  const story = [
    { icon: TriangleAlert, title: t.home.problemTitle, text: t.home.problem },
    { icon: Lightbulb, title: x.solutionTitle, text: x.solution },
    { icon: Target, title: t.home.objectiveTitle, text: t.home.objective },
  ];

  return (
    <div>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:py-14 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <p className="inline-block rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-primary">
              {t.prototypeBadge}
            </p>
            <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">{t.appName}</h1>
            <p className="mt-2 text-lg font-medium text-primary sm:text-xl">{t.tagline}</p>
            <p className="mt-4 text-base leading-relaxed text-foreground sm:text-lg">
              {t.home.intro}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-6 text-base">
                <Link to="/chatbot">
                  <MessageCircle />
                  {t.home.startChat}
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-base">
                <Link to="/voice">
                  <Mic />
                  {t.nav.voice}
                </Link>
              </Button>
            </div>
          </div>
          <div className="mx-auto w-full max-w-sm md:max-w-none">
            <HeroIllustration label={x.heroAlt} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 lg:grid-cols-3">
        {story.map(({ icon: Icon, title, text }) => (
          <article key={title} className="rounded-lg border border-border bg-card p-6">
            <div className="flex items-center gap-2 text-primary">
              <Icon className="size-5 shrink-0" />
              <h2 className="text-xl font-semibold text-foreground">{title}</h2>
            </div>
            <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-10">
        <h2 className="text-2xl font-bold">{x.servicesTitle}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ key, to, hash, icon: Icon }) => (
            <Link
              key={key}
              to={to}
              {...(hash ? { hash } : {})}
              className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary hover:bg-secondary"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-full bg-secondary text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-3 text-lg font-semibold">{t.extra.chat.categories[key]}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {serviceText[key]}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <h2 className="text-2xl font-bold">{x.howTitle}</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {x.steps.map((step, index) => (
              <li key={index} className="rounded-lg border border-border bg-card p-5">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary text-base font-bold text-primary-foreground">
                  {index + 1}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <Button asChild size="lg" className="mt-6 h-12 px-6 text-base">
            <Link to="/chatbot">
              <MessageCircle />
              {t.home.startChat}
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
