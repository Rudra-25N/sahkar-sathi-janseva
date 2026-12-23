import { Link } from "@tanstack/react-router";
import {
  Banknote,
  BookOpen,
  Building2,
  Calculator,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileText,
  FolderOpen,
  Globe,
  HandCoins,
  Handshake,
  Landmark,
  Leaf,
  ListChecks,
  MessageCircle,
  Monitor,
  Percent,
  PhoneCall,
  PiggyBank,
  Scale,
  ShieldCheck,
  Smartphone,
  Sprout,
  Store,
  Tractor,
  Umbrella,
  UserCheck,
  Users,
  Vote,
  Warehouse,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { PageHeading } from "@/components/PageHeading";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Dict } from "@/i18n/en";
import { SOURCE_URLS } from "@/lib/sources";
import type { SourceId } from "@/lib/sources";

type Page = keyof Dict["pages"];

const ICONS: Record<Page, LucideIcon[]> = {
  laws: [Users, Vote, Scale, Landmark, BookOpen, UserCheck, ClipboardCheck, Building2],
  schemes: [Monitor, BookOpen, Warehouse, Store, Globe, Banknote],
  insurance: [Umbrella, Percent, ShieldCheck, FileText, PhoneCall, Tractor],
  finance: [PiggyBank, HandCoins, Landmark, ShieldCheck, Smartphone, FolderOpen],
};
const PACS_ICONS = [HandCoins, Sprout, Warehouse, UserCheck];
const PMFBY_ICONS = [ShieldCheck, UserCheck, ListChecks, FileText];
const EXAMPLE_ICONS = [PiggyBank, HandCoins, Calculator, Landmark];

const SOURCES: Record<Page, SourceId[]> = {
  laws: ["crcs", "cooperation"],
  schemes: ["cooperation", "ncdc", "nabard"],
  insurance: ["pmfby"],
  finance: ["dicgc", "rbi", "nabard"],
};
const SCHEME_LINKS: SourceId[] = ["cooperation", "cooperation", "cooperation", "cooperation", "cooperation", "ncdc"];
const PACS_LINKS: SourceId[] = ["nabard", "cooperation", "cooperation", "cooperation"];

interface CardData {
  title: string;
  text: string;
  who?: string | undefined;
  link?: SourceId | undefined;
}

function InfoCard({ card, icon: Icon, learnMore }: { card: CardData; icon: LucideIcon; learnMore: string }) {
  return (
    <article className="flex flex-col rounded-lg border border-border bg-card p-5">
      <Icon className="size-6 text-primary" />
      <h3 className="mt-3 text-lg font-semibold leading-snug">{card.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
      {card.who && (
        <p className="mt-3 rounded-md bg-secondary px-3 py-2 text-sm leading-relaxed text-secondary-foreground">
          {card.who}
        </p>
      )}
      {card.link && (
        <div className="mt-auto pt-4">
          <Button asChild variant="outline" size="sm">
            <a
              href={SOURCE_URLS[card.link]}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${learnMore}: ${card.title}`}
            >
              {learnMore}
              <ExternalLink />
            </a>
          </Button>
        </div>
      )}
    </article>
  );
}

function AskButton({ label }: { label: string }) {
  return (
    <Button asChild>
      <Link to="/chatbot">
        <MessageCircle />
        {label}
      </Link>
    </Button>
  );
}

const GRID = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3";

/** Shared layout for the four information pages (laws, schemes, insurance, finance). */
export function InfoPage({ page }: { page: Page }) {
  const { t } = useLanguage();
  const content = t.pages[page];
  const info = t.extra.info;
  const icons = ICONS[page];

  const cards: CardData[] =
    page === "laws"
      ? [...info.lawsCards, ...content.cards]
      : page === "schemes"
        ? content.cards.map((card, index) => ({
            ...card,
            who: info.schemesWho[index],
            link: SCHEME_LINKS[index],
          }))
        : content.cards;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageHeading title={content.title} intro={content.intro} />

      {page === "insurance" && (
        <section className="mb-8 rounded-lg border border-primary bg-secondary p-5 sm:p-6">
          <h2 className="text-xl font-bold">{info.pmfby.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{info.pmfby.intro}</p>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {info.pmfby.sections.map((section, index) => {
              const Icon = PMFBY_ICONS[index] ?? Leaf;
              const List = index === 2 ? "ol" : "ul";
              return (
                <article key={index} className="rounded-lg border border-border bg-card p-5">
                  <div className="flex items-center gap-2">
                    <Icon className="size-5 shrink-0 text-primary" />
                    <h3 className="text-lg font-semibold">{section.title}</h3>
                  </div>
                  <List className="mt-3 space-y-2">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex gap-2 text-sm leading-relaxed">
                        {index === 2 ? (
                          <span className="font-semibold text-primary">{itemIndex + 1}.</span>
                        ) : (
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                        )}
                        <span>{item}</span>
                      </li>
                    ))}
                  </List>
                </article>
              );
            })}
          </div>
          <div className="mt-5">
            <AskButton label={t.common.askChatbot} />
          </div>
        </section>
      )}

      {page === "schemes" && <h2 className="mb-4 text-xl font-bold">{info.schemesHeading}</h2>}

      <div className={GRID}>
        {cards.map((card, index) => (
          <InfoCard key={index} card={card} icon={icons[index] ?? Leaf} learnMore={info.learnMore} />
        ))}
      </div>

      {page === "schemes" && (
        <section id="pacs" className="mt-10 scroll-mt-24">
          <h2 className="text-xl font-bold">{info.pacs.title}</h2>
          <p className="mb-4 mt-1 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            {info.pacs.intro}
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {info.pacs.cards.map((card, index) => (
              <InfoCard
                key={index}
                card={{ ...card, link: PACS_LINKS[index] }}
                icon={PACS_ICONS[index] ?? Handshake}
                learnMore={info.learnMore}
              />
            ))}
          </div>
        </section>
      )}

      {page === "finance" && (
        <section className="mt-10">
          <h2 className="mb-4 text-xl font-bold">{info.examples.title}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {info.examples.cards.map((card, index) => (
              <InfoCard
                key={index}
                card={card}
                icon={EXAMPLE_ICONS[index] ?? Calculator}
                learnMore={info.learnMore}
              />
            ))}
          </div>
        </section>
      )}

      <section className="mt-8 rounded-lg border border-border bg-secondary p-5">
        <h2 className="text-lg font-semibold">{t.common.keyPoints}</h2>
        <ul className="mt-3 space-y-2">
          {content.points.map((point, index) => (
            <li key={index} className="flex gap-2 text-sm leading-relaxed">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-6">
        <h2 className="text-lg font-semibold">{info.sourcesTitle}</h2>
        <ul className="mt-2 flex flex-wrap gap-2">
          {SOURCES[page].map((source) => (
            <li key={source}>
              <a
                href={SOURCE_URLS[source]}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-primary hover:border-primary hover:bg-secondary"
              >
                {info.sources[source]}
                <ExternalLink className="size-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6">
        <AskButton label={t.common.askChatbot} />
      </div>
    </div>
  );
}
