// Prototype chatbot logic: picks a predefined demo answer by keyword.
// No AI service is involved.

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
  | "fallback";

export const SUGGESTION_TOPICS = [
  "laws",
  "bylaws",
  "rights",
  "schemes",
  "pmfby",
  "premium",
  "loan",
  "savings",
] as const satisfies readonly TopicId[];

export type SuggestionTopic = (typeof SUGGESTION_TOPICS)[number];

// Order matters: more specific topics are checked first.
const RULES: { topic: TopicId; keywords: string[] }[] = [
  { topic: "premium", keywords: ["premium", "प्रीमियम", "પ્રીમિયમ"] },
  {
    topic: "claim",
    keywords: ["claim", "damage", "loss", "दावा", "क्लेम", "नुकसान", "દાવો", "ક્લેમ", "નુકસાન"],
  },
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
  { topic: "rights", keywords: ["right", "member", "अधिकार", "सदस्य", "અધિકાર", "સભ્ય"] },
  {
    topic: "laws",
    keywords: ["law", "laws", "act", "legal", "कानून", "अधिनियम", "કાયદો", "કાયદા", "અધિનિયમ"],
  },
  { topic: "pacs", keywords: ["pacs", "पैक्स", "પેક્સ"] },
  {
    topic: "schemes",
    keywords: ["scheme", "yojana", "ministry", "योजना", "मंत्रालय", "યોજના", "મંત્રાલય"],
  },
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

/** Returns the topic whose demo answer best fits the question. */
export function matchTopic(question: string): TopicId {
  const text = question.trim().toLowerCase();
  if (!text) return "fallback";
  for (const rule of RULES) {
    if (rule.keywords.some((keyword) => matches(text, keyword))) return rule.topic;
  }
  return "fallback";
}
