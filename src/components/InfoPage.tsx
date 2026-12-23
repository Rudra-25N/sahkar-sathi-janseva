import { Link } from "@tanstack/react-router";
import { CheckCircle2, MessageCircle } from "lucide-react";

import { PageHeading } from "@/components/PageHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useLanguage } from "@/i18n/LanguageContext";
import type { Dict } from "@/i18n/en";

/** Shared layout for the four information pages (laws, schemes, insurance, finance). */
export function InfoPage({ page }: { page: keyof Dict["pages"] }) {
  const { t } = useLanguage();
  const content = t.pages[page];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageHeading title={content.title} intro={content.intro} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {content.cards.map((card, index) => (
          <Card key={index}>
            <CardHeader className="pb-2">
              <h2 className="text-lg font-semibold leading-snug">{card.title}</h2>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">{card.text}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <section className="mt-6 rounded-lg border border-border bg-secondary p-5">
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

      <div className="mt-6">
        <Button asChild>
          <Link to="/chatbot">
            <MessageCircle />
            {t.common.askChatbot}
          </Link>
        </Button>
      </div>
    </div>
  );
}
