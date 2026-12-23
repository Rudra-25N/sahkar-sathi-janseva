import { createFileRoute } from "@tanstack/react-router";

import { InfoPage } from "@/components/InfoPage";

export const Route = createFileRoute("/laws")({
  head: () => ({
    meta: [
      { title: "Cooperative Laws and By-laws | Sahkar Saathi" },
      { name: "description", content: "Cooperative laws, by-laws, member rights and the Registrar's role explained in simple Gujarati, Hindi and English." },
      { property: "og:title", content: "Cooperative Laws and By-laws | Sahkar Saathi" },
      { property: "og:description", content: "Cooperative laws, by-laws, member rights and the Registrar's role explained in simple Gujarati, Hindi and English." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Page,
});

function Page() {
  return <InfoPage page="laws" />;
}
