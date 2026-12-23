import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/InfoPage";

export const Route = createFileRoute("/schemes")({
  head: () => ({
    meta: [
      { title: "Government Schemes | Sahkar Saathi" },
      { name: "description", content: "Ministry of Cooperation schemes and services for PACS and cooperative members, in Gujarati, Hindi and English." },
      { property: "og:title", content: "Government Schemes | Sahkar Saathi" },
      { property: "og:description", content: "Ministry of Cooperation schemes and services for PACS and cooperative members, in Gujarati, Hindi and English." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <InfoPage page="schemes" />;
}
