import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/InfoPage";

export const Route = createFileRoute("/financial-literacy")({
  head: () => ({
    meta: [
      { title: "Financial Literacy | Sahkar Saathi" },
      { name: "description", content: "Simple savings, loan and digital safety tips and how cooperative banking works, in Gujarati, Hindi and English." },
      { property: "og:title", content: "Financial Literacy | Sahkar Saathi" },
      { property: "og:description", content: "Simple savings, loan and digital safety tips and how cooperative banking works, in Gujarati, Hindi and English." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <InfoPage page="finance" />;
}
