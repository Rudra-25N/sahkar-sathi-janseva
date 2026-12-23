import { describe, expect, it } from "vitest";

import { matchTopic } from "@/lib/chatbot";
import { validateComplaint } from "@/lib/complaints";

describe("complaint form validation", () => {
  it("accepts a complaint with name, category and description", () => {
    const result = validateComplaint({
      name: "  Ramesh Patel ",
      category: "loan",
      description: "My crop loan was not credited on time.",
    });
    expect(result).toEqual({
      ok: true,
      data: {
        name: "Ramesh Patel",
        category: "loan",
        description: "My crop loan was not credited on time.",
      },
    });
  });

  it("rejects an empty name, a missing category and a too-short description", () => {
    const result = validateComplaint({ name: " ", category: "", description: "short" });
    expect(result).toEqual({ ok: false, invalid: ["name", "category", "description"] });
  });
});

describe("demo chatbot answers", () => {
  it.each([
    ["What is PMFBY?", "pmfby"],
    ["पीएमएफबीवाई में कितना प्रीमियम है?", "premium"],
    ["સહકારી કાયદા શું છે?", "laws"],
    ["Tell me about by-laws", "bylaws"],
    ["Which schemes are there?", "schemes"],
    ["How do I get a KCC loan?", "loan"],
    ["How is the weather in this city?", "fallback"],
  ])("answers %s with the %s topic", (question, topic) => {
    expect(matchTopic(question)).toBe(topic);
  });
});
