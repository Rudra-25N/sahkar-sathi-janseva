// Prototype chatbot logic: picks a predefined demo answer by keyword.
// No AI service is involved.

import type { Dict } from "@/i18n/en";

export type TopicId =
  | "greeting"
  | "laws"
  | "bylaws"
  | "rights"
  | "schemes"
  | "pacs"
  | "pmfby"
  | "premium"
  | "claim"
  | "loan"
  | "savings"
  | "grievance"
  | "storage"
  | "documents"
  | "pacsJoin"
  | "interest"
  | "track"
  | "fallback";

// The six question categories shown in the chatbot, each with its sample questions.
export const CATEGORIES = [
  { id: "laws", topics: ["laws", "bylaws", "rights"] },
  { id: "schemes", topics: ["schemes", "storage"] },
  { id: "pmfby", topics: ["pmfby", "premium", "documents", "claim"] },
  { id: "pacs", topics: ["pacs", "pacsJoin"] },
  { id: "finance", topics: ["savings", "loan", "interest"] },
  { id: "grievance", topics: ["grievance", "track"] },
] as const satisfies readonly { id: string; topics: readonly TopicId[] }[];

export type CategoryId = (typeof CATEGORIES)[number]["id"];
export type SuggestionTopic = (typeof CATEGORIES)[number]["topics"][number];

// Questions offered after each answer, so the demo conversation can continue.
export const FOLLOW_UPS: Record<TopicId, readonly [SuggestionTopic, SuggestionTopic]> = {
  greeting: ["laws", "pmfby"],
  fallback: ["laws", "pmfby"],
  laws: ["bylaws", "rights"],
  bylaws: ["rights", "laws"],
  rights: ["bylaws", "grievance"],
  schemes: ["storage", "pacs"],
  storage: ["pacs", "schemes"],
  pacs: ["pacsJoin", "loan"],
  pacsJoin: ["loan", "rights"],
  pmfby: ["premium", "documents"],
  premium: ["documents", "claim"],
  documents: ["claim", "premium"],
  claim: ["documents", "grievance"],
  loan: ["interest", "savings"],
  savings: ["interest", "loan"],
  interest: ["loan", "savings"],
  grievance: ["track", "rights"],
  track: ["grievance", "rights"],
};

const MORE_KEYWORDS = ["more", "detail", "next", "और बताइए", "और बताओ", "और जानकारी", "વધુ"];

type ExtraAnswer = keyof Dict["extra"]["chat"]["answers"];
type ExtraQuestion = keyof Dict["extra"]["chat"]["suggestions"];

/** The demo answer for a topic in the selected language. */
export function answerText(t: Dict, topic: TopicId | "welcome"): string {
  if (topic in t.extra.chat.answers) return t.extra.chat.answers[topic as ExtraAnswer];
  return t.chat.answers[topic as Exclude<TopicId | "welcome", ExtraAnswer>];
}

/** The sample question for a topic in the selected language. */
export function questionText(t: Dict, topic: SuggestionTopic): string {
  if (topic in t.extra.chat.suggestions) return t.extra.chat.suggestions[topic as ExtraQuestion];
  return t.chat.suggestions[topic as Exclude<SuggestionTopic, ExtraQuestion>];
}

// Order matters: more specific topics are checked first.
const RULES: { topic: TopicId; keywords: string[] }[] = [
  { topic: "premium", keywords: ["premium", "प्रीमियम", "પ્રીમિયમ"] },
  {
    topic: "claim",
    keywords: ["claim", "damage", "loss", "दावा", "क्लेम", "नुकसान", "દાવો", "ક્લેમ", "નુકસાન"],
  },
  { topic: "documents", keywords: ["document", "papers", "दस्तावेज", "दस्तावेज़", "કાગળ", "દસ્તાવેજ"] },
  {
    topic: "pmfby",
    keywords: [
      "pmfby",
      "fasal bima",
      "insurance",
      "पीएमएफबीवाई",
      "फसल बीमा",
      "बीमा",
      "પીએમએફબીવાય",
      "પાક વીમો",
      "વીમો",
      "વીમા",
    ],
  },
  {
    topic: "bylaws",
    keywords: [
      "by-law",
      "bylaw",
      "bye-law",
      "bye law",
      "by law",
      "उपनियम",
      "उपविधि",
      "પેટા-નિયમ",
      "પેટા નિયમ",
      "પેટાનિયમ",
    ],
  },
  {
    topic: "pacsJoin",
    keywords: ["join", "become a member", "membership", "सदस्य कैसे", "सदस्य बन", "સભ્ય કેવી", "સભ્ય બન"],
  },
  { topic: "rights", keywords: ["right", "member", "अधिकार", "सदस्य", "અધિકાર", "સભ્ય"] },
  {
    topic: "laws",
    keywords: ["law", "laws", "act", "legal", "कानून", "अधिनियम", "કાયદો", "કાયદા", "અધિનિયમ"],
  },
  {
    topic: "storage",
    keywords: ["storage", "godown", "grain", "भंडारण", "गोदाम", "સંગ્રહ", "ગોડાઉન"],
  },
  { topic: "pacs", keywords: ["pacs", "पैक्स", "પેક્સ"] },
  {
    topic: "schemes",
    keywords: ["scheme", "yojana", "ministry", "योजना", "मंत्रालय", "યોજના", "મંત્રાલય"],
  },
  { topic: "interest", keywords: ["interest", "ब्याज", "વ્યાજ"] },
  {
    topic: "loan",
    keywords: [
      "loan",
      "kcc",
      "credit",
      "ऋण",
      "कर्ज",
      "लोन",
      "क्रेडिट",
      "केसीसी",
      "લોન",
      "ધિરાણ",
      "ક્રેડિટ",
      "કેસીસી",
    ],
  },
  {
    topic: "savings",
    keywords: [
      "saving",
      "save",
      "bank",
      "deposit",
      "money",
      "financ",
      "बचत",
      "बैंक",
      "पैसा",
      "पैसे",
      "वित्तीय",
      "બચત",
      "બેંક",
      "પૈસા",
      "નાણાકીય",
    ],
  },
  {
    topic: "track",
    keywords: ["track", "status", "reference", "ट्रैक", "स्थिति", "संदर्भ", "ટ્રેક", "સ્થિતિ", "સંદર્ભ"],
  },
  { topic: "grievance", keywords: ["complain", "grievance", "शिकायत", "ફરિયાદ"] },
  {
    topic: "greeting",
    keywords: ["hi", "hey", "hello", "namaste", "नमस्ते", "नमस्कार", "નમસ્તે", "કેમ છો"],
  },
];

function isAscii(text: string): boolean {
  return /^[\x20-\x7e]+$/.test(text);
}

function escapeRegex(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matches(text: string, keyword: string): boolean {
  if (!isAscii(keyword)) return text.includes(keyword);
  // Short English words must match as a whole word ("hi" must not match "this").
  const pattern =
    keyword.length <= 3 ? `\\b${escapeRegex(keyword)}\\b` : `\\b${escapeRegex(keyword)}`;
  return new RegExp(pattern, "i").test(text);
}

/**
 * Returns the topic whose demo answer best fits the question. A follow-up such as
 * "tell me more" continues from the previous answer when one is given.
 */
export function matchTopic(question: string, previous?: TopicId): TopicId {
  const text = question.trim().toLowerCase();
  if (!text) return "fallback";
  for (const rule of RULES) {
    if (rule.keywords.some((keyword) => matches(text, keyword))) return rule.topic;
  }
  if (previous && MORE_KEYWORDS.some((keyword) => matches(text, keyword))) {
    return FOLLOW_UPS[previous][0];
  }
  return "fallback";
}
