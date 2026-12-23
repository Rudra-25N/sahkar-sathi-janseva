import { describe, expect, it } from "vitest";

import { matchTopic } from "@/lib/chatbot";
import { complaintStage, validateComplaint } from "@/lib/complaints";

describe("complaint form validation", () => {
  it("accepts a complaint with name, mobile number, category and description", () => {
    const result = validateComplaint({
      name: "  Ramesh Patel ",
      mobile: "9876543210",
      category: "loan",
      description: "My crop loan was not credited on time.",
    });
    expect(result).toEqual({
      ok: true,
      data: {
        name: "Ramesh Patel",
        mobile: "9876543210",
        category: "loan",
        description: "My crop loan was not credited on time.",
      },
    });
  });

  it("rejects an empty name, a missing category and a too-short description", () => {
    const result = validateComplaint({ name: " ", mobile: "", category: "", description: "short" });
    expect(result).toEqual({
      ok: false,
      invalid: ["name", "mobile", "category", "description"],
    });
  });

  it.each(["12345", "1234567890", "98765432101", "98765abcde"])(
    "rejects the mobile number %s",
    (mobile) => {
      const result = validateComplaint({
        name: "Ramesh Patel",
        mobile,
        category: "loan",
        description: "My crop loan was not credited on time.",
      });
      expect(result).toEqual({ ok: false, invalid: ["mobile"] });
    },
  );

  it("moves a demo complaint from received to under review to resolved", () => {
    const created = "2026-01-01T00:00:00.000Z";
    const at = (seconds: number) => new Date(created).getTime() + seconds * 1000;
    expect(complaintStage(created, at(5))).toBe("received");
    expect(complaintStage(created, at(90))).toBe("review");
    expect(complaintStage(created, at(200))).toBe("resolved");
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
    ["Which documents are needed for PMFBY?", "documents"],
    ["How can I become a member of a PACS?", "pacsJoin"],
    ["ब्याज क्या है?", "interest"],
    ["અનાજ સંગ્રહ યોજના શું છે?", "storage"],
    ["How can I track my complaint?", "track"],
    ["How is the weather in this city?", "fallback"],
  ])("answers %s with the %s topic", (question, topic) => {
    expect(matchTopic(question)).toBe(topic);
  });

  it("continues from the previous answer on a follow-up question", () => {
    expect(matchTopic("Tell me more", "pmfby")).toBe("premium");
    expect(matchTopic("વધુ જણાવો", "pacs")).toBe("pacsJoin");
    expect(matchTopic("Tell me more")).toBe("fallback");
  });
});
