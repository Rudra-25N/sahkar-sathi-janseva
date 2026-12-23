// Text added for the improved home page, chatbot categories, info sections and complaint tracking.
export const enExtra = {
  home: {
    heroAlt: "A farmer using Sahkar Saathi on a phone near a cooperative society building",
    solutionTitle: "Our solution",
    solution:
      "Sahkar Saathi brings everything into one simple website: a chatbot that answers in Gujarati, Hindi and English, easy information cards with official source links, voice input with read-aloud, and a complaint form with tracking.",
    servicesTitle: "Our six services",
    pacsService: "Know what your village PACS offers and how to become a member.",
    howTitle: "How it works",
    steps: [
      { title: "Choose your language", text: "Pick Gujarati, Hindi or English at the top. The whole website changes." },
      { title: "Ask or tap a question", text: "Type, speak or tap a suggested question in the chatbot." },
      { title: "Read or listen to the answer", text: "Get a simple answer, hear it aloud and open the related page to learn more." },
    ],
  },
  chat: {
    categoriesTitle: "Choose a topic",
    followUpTitle: "You can also ask",
    categories: {
      laws: "Cooperative Laws",
      schemes: "Government Schemes",
      pmfby: "PMFBY",
      pacs: "PACS Services",
      finance: "Financial Literacy",
      grievance: "Grievance Assistance",
    },
    suggestions: {
      storage: "What is the grain storage plan?",
      pacs: "What is a PACS?",
      pacsJoin: "How can I become a member of a PACS?",
      claim: "How do I claim crop insurance?",
      documents: "Which documents are needed for PMFBY?",
      interest: "What is interest? Give an example.",
      grievance: "How do I register a complaint?",
      track: "How can I track my complaint?",
    },
    answers: {
      storage:
        "Under the world's largest grain storage plan in the cooperative sector, PACS can build godowns, custom hiring centres and processing units in the village. Farmers can store their crop close to home and sell it when the price is better. Ask your PACS if it is part of this plan.",
      documents:
        "For PMFBY keep these ready: Aadhaar card, bank passbook, land record (or tenancy agreement for tenant farmers), a sowing declaration and your mobile number. Apply before the cut-off date at your bank, PACS, Common Service Centre, the PMFBY portal or the Crop Insurance app.",
      pacsJoin:
        "Any adult farmer or resident living in the area of a PACS can apply. Fill in the membership form, buy at least one share and pay the entry fee written in the by-laws. Carry your Aadhaar, land or residence proof and a photo. The managing committee approves the membership.",
      interest:
        "Interest is the cost of borrowing money, or the reward for saving it. Example: on a loan of ₹1,00,000 at 7% a year you pay ₹7,000 interest in one year. If you repay a Kisan Credit Card loan on time, the rate becomes 4%, so you pay only ₹4,000. A moneylender charging 3% a month takes ₹36,000 in a year.",
      track:
        "After you submit a complaint you get a reference number starting with SS-. Enter it in “Track your complaint” on the Grievance page to see its status. In this prototype the status is only a demo and is stored on your own device.",
    },
  },
  info: {
    learnMore: "Learn more",
    sourcesTitle: "Official sources",
    sources: {
      cooperation: "Ministry of Cooperation",
      pmfby: "PMFBY portal",
      ncdc: "National Cooperative Development Corporation (NCDC)",
      nabard: "NABARD",
      dicgc: "Deposit Insurance (DICGC)",
      crcs: "Central Registrar of Cooperative Societies",
      rbi: "Reserve Bank of India",
    },
    lawsCards: [
      {
        title: "What is a cooperative society?",
        text: "A group of people who join voluntarily to meet a common need such as credit, dairy or marketing. The members own it, run it democratically and share the benefits.",
      },
      {
        title: "How a society is governed",
        text: "Members elect a managing committee that looks after daily work. Big decisions are taken in the Annual General Meeting, where the accounts and audit report are shown to all members.",
      },
    ],
    schemesHeading: "Schemes and initiatives",
    schemesWho: [
      "For: members of working PACS. The benefit reaches you through your PACS.",
      "For: PACS that adopt the model by-laws, and their members.",
      "For: PACS that have land for a godown. Farmers of the area can use it.",
      "For: all villagers near a PACS that runs these centres.",
      "For: cooperative societies that become members, and their farmers.",
      "For: registered cooperative societies with a workable project.",
    ],
    pacs: {
      title: "PACS services",
      intro:
        "PACS (Primary Agricultural Credit Society) is the cooperative at village level. These are the services a member can use.",
      cards: [
        {
          title: "Crop loans and Kisan Credit Card",
          text: "Short-term crop loans at low interest through the Kisan Credit Card, linked to the District Central Cooperative Bank.",
          who: "For: farmer members of the PACS.",
        },
        {
          title: "Seeds, fertiliser and farm inputs",
          text: "Good quality seeds, fertiliser and pesticides sold at fair prices close to the village.",
          who: "For: members and local farmers.",
        },
        {
          title: "Storage and other services",
          text: "Godowns, crop purchase, a Common Service Centre and other services, depending on your PACS.",
          who: "For: depends on what your PACS offers. Ask at its office.",
        },
        {
          title: "How to become a member",
          text: "Fill in the membership form, buy a share and pay the entry fee as per the by-laws. Carry Aadhaar and land or residence proof.",
          who: "For: adult farmers and residents of the PACS area.",
        },
      ],
    },
    pmfby: {
      title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
      intro: "Everything a farmer needs to know before enrolling, in four short lists.",
      sections: [
        {
          title: "Benefits",
          items: [
            "Covers crop loss from natural calamities, pests and diseases.",
            "Small premium: 2% for Kharif, 1.5% for Rabi, 5% for commercial and horticultural crops.",
            "Cover from sowing to after harvest.",
            "Claim money is paid directly into your bank account.",
          ],
        },
        {
          title: "Who is eligible",
          items: [
            "All farmers growing notified crops in notified areas.",
            "Owner farmers, tenant farmers and sharecroppers.",
            "Voluntary for farmers with or without a crop loan.",
          ],
        },
        {
          title: "How to apply",
          items: [
            "Check the notified crops and the cut-off date for the season.",
            "Go to your bank, PACS, Common Service Centre, the PMFBY portal or the Crop Insurance app.",
            "Fill in crop, land and bank details and pay your share of the premium.",
            "Keep the receipt and application number safe.",
          ],
        },
        {
          title: "Documents needed",
          items: [
            "Aadhaar card",
            "Bank passbook",
            "Land record or tenancy agreement",
            "Sowing declaration",
            "Mobile number",
          ],
        },
      ],
    },
    examples: {
      title: "Simple examples",
      cards: [
        {
          title: "Savings",
          text: "If you save ₹500 every month, you will have ₹6,000 in a year, plus interest. That is enough for seeds or a small emergency.",
        },
        {
          title: "Loans",
          text: "A ₹1,00,000 Kisan Credit Card loan repaid on time costs about ₹4,000 interest in a year. The same amount from a moneylender at 3% a month costs about ₹36,000.",
        },
        {
          title: "Interest",
          text: "Interest is the price of using money. 7% a year means ₹7 on every ₹100 for one year. On ₹50,000 that is ₹3,500.",
        },
        {
          title: "Cooperative banking",
          text: "You deposit ₹10,000 in your cooperative bank. The bank lends it to another member for farming. You earn interest, and your deposit is insured up to ₹5 lakh.",
        },
      ],
    },
  },
  grievance: {
    mobile: "Mobile number",
    mobilePlaceholder: "10-digit mobile number",
    mobileError: "Please enter a valid 10-digit mobile number.",
    portalNote: "This is not an actual government complaint portal.",
    trackTitle: "Track your complaint",
    trackIntro: "Enter the reference number you received after submitting.",
    trackPlaceholder: "For example SS-ABC123",
    trackButton: "Track",
    notFound: "No complaint with this reference number was found on this device.",
    statusLabel: "Status",
    stages: { received: "Received", review: "Under review", resolved: "Resolved" },
    statusNote:
      "Demo status only: it moves forward by itself after a minute to show how tracking would look.",
  },
};

export type ExtraDict = typeof enExtra;
