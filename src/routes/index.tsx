import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BookOpen,
  Landmark,
  MessageCircle,
  MessageSquareWarning,
  Mic,
  PiggyBank,
  Sprout,
  Target,
  TriangleAlert,
} from "lucide-react";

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

const FEATURES = [
  { to: "/chatbot", key: "chatbot", icon: MessageCircle },
  { to: "/laws", key: "laws", icon: BookOpen },
  { to: "/schemes", key: "schemes", icon: Landmark },
  { to: "/crop-insurance", key: "insurance", icon: Sprout },
  { to: "/financial-literacy", key: "finance", icon: PiggyBank },
  { to: "/grievance", key: "grievance", icon: MessageSquareWarning },
  { to: "/voice", key: "voice", icon: Mic },
] as const;

function Index() {
  const { t } = useLanguage();

  return (
    <div>
      <section className="border-b border-border bg-secondary">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
          <p className="inline-block rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold text-primary">
            {t.prototypeBadge}
          </p>
          <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-5xl">{t.appName}</h1>
          <p className="mt-2 text-lg font-medium text-primary sm:text-xl">{t.tagline}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-foreground sm:text-lg">
            {t.home.intro}
          </p>
          <Button asChild size="lg" className="mt-6 h-12 px-6 text-base">
            <Link to="/chatbot">
              <MessageCircle />
              {t.home.startChat}
            </Link>
          </Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-4 py-10 md:grid-cols-2">
        <article className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-2 text-primary">
            <TriangleAlert className="size-5 shrink-0" />
            <h2 className="text-xl font-semibold text-foreground">{t.home.problemTitle}</h2>
          </div>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t.home.problem}</p>
        </article>
        <article className="rounded-lg border border-border bg-card p-6">
          <div className="flex items-center gap-2 text-primary">
            <Target className="size-5 shrink-0" />
            <h2 className="text-xl font-semibold text-foreground">{t.home.objectiveTitle}</h2>
          </div>
          <p className="mt-3 leading-relaxed text-muted-foreground">{t.home.objective}</p>
        </article>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-12">
        <h2 className="text-2xl font-bold">{t.home.featuresTitle}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(({ to, key, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="rounded-lg border border-border bg-card p-5 transition-colors hover:border-primary hover:bg-secondary"
            >
              <Icon className="size-6 text-primary" />
              <h3 className="mt-3 font-semibold">{t.nav[key]}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {t.home.features[key]}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
