import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/InfoPage";

export const Route = createFileRoute("/crop-insurance")({
  head: () => ({
    meta: [
      { title: "Crop Insurance (PMFBY) | Sahkar Saathi" },
      { name: "description", content: "PMFBY premium, cover, enrolment and claims, plus other farm support, in Gujarati, Hindi and English." },
      { property: "og:title", content: "Crop Insurance (PMFBY) | Sahkar Saathi" },
      { property: "og:description", content: "PMFBY premium, cover, enrolment and claims, plus other farm support, in Gujarati, Hindi and English." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <InfoPage page="insurance" />;
}
