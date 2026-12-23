import { enExtra } from "./en.extra";

export const en = {
  appName: "Sahkar Saathi",
  tagline: "Your digital companion for cooperatives",
  prototypeBadge: "Hackathon prototype",
  languageLabel: "Language",
  menu: "Menu",
  nav: {
    home: "Home",
    chatbot: "Chatbot",
    laws: "Cooperative Laws",
    schemes: "Govt. Schemes",
    insurance: "Crop Insurance",
    finance: "Financial Literacy",
    grievance: "Grievance",
    voice: "Voice Help",
  },
  footer: {
    note: "Hackathon prototype. Information is for demonstration only — please confirm with official sources.",
  },
  common: {
    askChatbot: "Ask the chatbot",
    keyPoints: "Key points to remember",
    open: "Open",
  },
  home: {
    introTitle: "About the project",
    intro:
      "Sahkar Saathi is a simple multilingual assistant for farmers and members of cooperative societies. It explains cooperative laws, government schemes, crop insurance and basic finance in Gujarati, Hindi and English.",
    startChat: "Start Chatbot",
    problemTitle: "Problem statement",
    problem:
      "Many farmers and cooperative members find it hard to get clear information. Laws and by-laws are written in difficult legal language, scheme details are spread across many websites, and most of it is not available in the local language. Because of this, people miss benefits and do not know where to complain.",
    objectiveTitle: "Objective",
    objective:
      "To give every cooperative member one easy place to ask questions, read simple explanations, learn about schemes and insurance, improve money skills and raise a grievance — by text or by voice, in their own language.",
    featuresTitle: "What you can do here",
    features: {
      chatbot: "Ask questions and get simple demo answers.",
      laws: "Understand cooperative laws and by-laws in plain words.",
      schemes: "See schemes and services of the Ministry of Cooperation.",
      insurance: "Learn about PMFBY and other farm support.",
      finance: "Read basic money tips and how cooperative banks work.",
      grievance: "Submit a complaint using a short form.",
      voice: "Speak your question and listen to the answer.",
    },
  },
  chat: {
    title: "Sahkar Saathi Chatbot",
    prototypeNote:
      "This is a prototype chatbot. It gives predefined demo answers and is not connected to a real AI service.",
    placeholder: "Type your question here…",
    send: "Send",
    suggestionsTitle: "Common questions",
    clear: "Clear chat",
    listen: "Listen",
    stop: "Stop",
    you: "You",
    bot: "Sahkar Saathi",
    micStart: "Speak your question",
    micStop: "Stop listening",
    listening: "Listening… please speak now.",
    suggestions: {
      laws: "What are cooperative laws?",
      bylaws: "What are by-laws?",
      rights: "What are my rights as a member?",
      schemes: "Which schemes does the Ministry of Cooperation offer?",
      pmfby: "What is PMFBY?",
      premium: "How much premium do I pay under PMFBY?",
      loan: "How can I get a Kisan Credit Card loan?",
      savings: "How can I save money safely?",
    },
    answers: {
      welcome:
        "Namaste! I am Sahkar Saathi, a prototype chatbot. Ask me about cooperative laws, government schemes, PMFBY crop insurance or money matters. You can also tap a common question below.",
      greeting:
        "Hello! How can I help you today? You can ask about cooperative laws, schemes, crop insurance or financial literacy.",
      laws:
        "Cooperative laws are the rules for forming and running a cooperative society. Each state has its own Cooperative Societies Act (for example, the Gujarat Co-operative Societies Act, 1961). Societies working in more than one state follow the Multi-State Co-operative Societies Act, 2002. These laws cover registration, membership, elections, audit and settling disputes.",
      bylaws:
        "By-laws are a society's own rule book. They are made by the members and approved by the Registrar. By-laws say who can become a member, how much share money is needed, how elections and meetings are held, and how profit is shared. By-laws cannot go against the Cooperative Societies Act.",
      rights:
        "As a member you can: vote in elections (one member, one vote), attend the Annual General Meeting, see the by-laws and audited accounts, stand for election to the managing committee, and get a share of the surplus as decided by the society.",
      schemes:
        "The Ministry of Cooperation runs several initiatives: computerisation of PACS, model by-laws that let PACS offer many services, the world's largest grain storage plan in the cooperative sector, PACS working as Common Service Centres and Jan Aushadhi Kendras, and loans to cooperatives through NCDC. See the Govt. Schemes page for details.",
      pacs:
        "PACS means Primary Agricultural Credit Society. It is the village-level cooperative that gives short-term crop loans, seeds and fertiliser to farmers. Under new model by-laws a PACS can also run a godown, a Common Service Centre, a Jan Aushadhi Kendra and more.",
      pmfby:
        "PMFBY (Pradhan Mantri Fasal Bima Yojana) is the government crop insurance scheme started in 2016. It protects farmers against crop loss from natural calamities, pests and diseases. Farmers pay a small premium and the government pays the rest. You can enrol through a bank, PACS, Common Service Centre or the PMFBY portal.",
      premium:
        "Under PMFBY the farmer pays at most 2% of the sum insured for Kharif crops, 1.5% for Rabi crops and 5% for annual commercial and horticultural crops. The remaining premium is paid by the Central and State governments.",
      claim:
        "If your insured crop is damaged by a local calamity or after harvest, inform the insurance company, bank or agriculture office within 72 hours. You can use the Crop Insurance app or the Krishi Rakshak helpline 14447. Keep your policy number, land details and photos of the damage ready.",
      loan:
        "With a Kisan Credit Card (KCC) you can get a short-term crop loan from a PACS, cooperative bank or other bank. Take your Aadhaar, land records and a passport photo. Crop loans up to ₹3 lakh are given at 7% interest, and farmers who repay on time get a 3% rebate, so the effective rate is 4%.",
      savings:
        "Save a small fixed amount every month in a savings or recurring deposit account. Keep money in a bank or cooperative bank instead of at home. Borrow only what you can repay, avoid informal lenders with high interest, and never share your OTP or PIN with anyone.",
      grievance:
        "You can submit a complaint on the Grievance page of this website. Fill in your name, choose a category and describe the problem. In this prototype the complaint is saved only on your own device.",
      fallback:
        "Sorry, I do not have a demo answer for that yet. Please try asking about cooperative laws, by-laws, government schemes, PMFBY crop insurance, Kisan Credit Card or savings.",
    },
  },
  pages: {
    laws: {
      title: "Cooperative Laws and By-laws",
      intro:
        "A cooperative society is owned and run by its members. Laws and by-laws make sure it works fairly and openly. Here they are explained in simple words.",
      cards: [
        {
          title: "What is a cooperative law?",
          text: "It is an Act passed by the government that says how a cooperative society is registered, managed, audited and closed. Every state has its own Cooperative Societies Act.",
        },
        {
          title: "State and multi-state laws",
          text: "A society working in one state follows the state Act, such as the Gujarat Co-operative Societies Act, 1961. A society working in several states follows the Multi-State Co-operative Societies Act, 2002.",
        },
        {
          title: "What are by-laws?",
          text: "By-laws are the society's own rules, made by members and approved by the Registrar. They cover membership, share money, meetings, elections and sharing of profit.",
        },
        {
          title: "Rights of a member",
          text: "One member, one vote. A member can attend the general meeting, see the accounts and by-laws, contest elections and receive a share of the surplus.",
        },
        {
          title: "Duties of a member",
          text: "Pay share money and dues on time, take part in meetings, follow the by-laws and use the services of the society honestly.",
        },
        {
          title: "Role of the Registrar",
          text: "The Registrar of Cooperative Societies registers societies, approves by-laws, arranges audit and inquiry, and helps settle disputes.",
        },
      ],
      points: [
        "By-laws can never go against the Cooperative Societies Act.",
        "The general body of members is the highest authority of the society.",
        "Elections to the managing committee must be held on time.",
        "Accounts must be audited every year and shown to members.",
      ],
    },
    schemes: {
      title: "Government Schemes and Services",
      intro:
        "The Ministry of Cooperation was created in July 2021 with the vision of “Sahkar se Samriddhi” (prosperity through cooperation). These are some of its main initiatives.",
      cards: [
        {
          title: "Computerisation of PACS",
          text: "Village-level PACS are being given common software and computers so that records are clear, loans are faster and members can trust the accounts.",
        },
        {
          title: "Model by-laws for PACS",
          text: "New model by-laws allow a PACS to do more than 25 activities such as dairy, fishery, godowns, fuel and LPG distribution, in addition to crop loans.",
        },
        {
          title: "Grain storage plan",
          text: "The world's largest grain storage plan in the cooperative sector helps PACS build godowns and processing units so farmers can store crops near their village.",
        },
        {
          title: "PACS as service centres",
          text: "PACS can work as Common Service Centres, PM Kisan Samriddhi Kendras and Jan Aushadhi Kendras, bringing digital services, farm inputs and low-cost medicines to villages.",
        },
        {
          title: "New national cooperatives",
          text: "Three national societies were set up: NCEL for exports, NCOL for organic products and BBSSL for quality seeds, so that members get better markets.",
        },
        {
          title: "NCDC financial support",
          text: "The National Cooperative Development Corporation gives loans and grants to cooperatives for storage, processing, marketing, dairy, fishery and women's groups.",
        },
      ],
      points: [
        "Ask your PACS or district cooperative office which services are available near you.",
        "Scheme rules can change. Always check the latest details on official websites.",
        "Benefits usually reach members through their own cooperative society.",
      ],
    },
    insurance: {
      title: "Crop Insurance and Agricultural Support",
      intro:
        "Pradhan Mantri Fasal Bima Yojana (PMFBY) protects farmers from crop loss. Here is how it works, along with other useful farm support.",
      cards: [
        {
          title: "What is PMFBY?",
          text: "A government crop insurance scheme started in 2016. It pays compensation when notified crops are damaged by drought, flood, hailstorm, cyclone, pests or disease.",
        },
        {
          title: "Low premium for farmers",
          text: "Farmers pay at most 2% for Kharif crops, 1.5% for Rabi crops and 5% for annual commercial and horticultural crops. The government pays the rest.",
        },
        {
          title: "What is covered?",
          text: "Prevented sowing, loss to the standing crop, post-harvest loss in the field (up to 14 days) and local calamities such as hailstorm or landslide.",
        },
        {
          title: "How to enrol",
          text: "Enrol before the cut-off date through your bank, PACS, Common Service Centre or the PMFBY portal. Carry Aadhaar, bank passbook, land record and sowing details.",
        },
        {
          title: "How to claim",
          text: "Report local or post-harvest loss within 72 hours through the Crop Insurance app, helpline 14447, your bank or the agriculture office.",
        },
        {
          title: "Other farm support",
          text: "Kisan Credit Card for low-interest crop loans, PM-KISAN income support of ₹6,000 a year, and the Soil Health Card for correct fertiliser use.",
        },
      ],
      points: [
        "PMFBY is voluntary for all farmers.",
        "Crops and cut-off dates are announced by each state for every season.",
        "Some states run their own crop support scheme instead of PMFBY. Check what applies in your state.",
      ],
    },
    finance: {
      title: "Financial Literacy and Cooperative Banking",
      intro:
        "Good money habits protect your family and your farm. These simple tips also explain how cooperative banks serve rural members.",
      cards: [
        {
          title: "Save regularly",
          text: "Put aside a small amount every month in a savings or recurring deposit account. Small, regular savings grow into a helpful emergency fund.",
        },
        {
          title: "Borrow wisely",
          text: "Take a loan only for a clear need and compare interest rates. A Kisan Credit Card loan costs much less than borrowing from informal moneylenders.",
        },
        {
          title: "How cooperative banking works",
          text: "It has three levels: PACS in the village, the District Central Cooperative Bank (DCCB) in the district and the State Cooperative Bank at the top.",
        },
        {
          title: "Your deposits are insured",
          text: "Deposits in cooperative banks are insured by DICGC up to ₹5 lakh per depositor per bank. Ask your bank if it is covered.",
        },
        {
          title: "Stay safe with digital payments",
          text: "Never share your OTP, PIN or card details. Bank staff never ask for them. Use UPI only on your own phone and check the name before paying.",
        },
        {
          title: "Keep records",
          text: "Keep your passbook updated and save loan papers, receipts and insurance policy numbers in one safe place.",
        },
      ],
      points: [
        "Repay crop loans on time to get the interest rebate.",
        "Plan income and expenses before each crop season.",
        "Buy insurance for crop, life and health to reduce risk.",
      ],
    },
  },
  grievance: {
    title: "Grievance Redressal",
    intro:
      "Facing a problem with your cooperative society, loan, insurance or a scheme? Fill in this short form to record your complaint.",
    demoNote: "Prototype: complaints are saved only in this browser and are not sent to any office.",
    name: "Your name",
    namePlaceholder: "Enter your full name",
    category: "Complaint category",
    categoryPlaceholder: "Choose a category",
    description: "Describe your problem",
    descriptionPlaceholder: "Write what happened, where and when…",
    submit: "Submit Complaint",
    categories: {
      membership: "Membership or election",
      loan: "Loan or credit",
      insurance: "Crop insurance",
      scheme: "Government scheme",
      service: "Society service or staff",
      other: "Other",
    },
    errors: {
      name: "Please enter your name (2 to 100 characters).",
      category: "Please choose a category.",
      description: "Please describe the problem (10 to 1000 characters).",
    },
    successTitle: "Complaint submitted",
    success: "Thank you. Your complaint has been recorded.",
    reference: "Reference number",
    savedTitle: "Saved demo complaints",
    empty: "No complaints submitted yet.",
    clearAll: "Clear all",
  },
  voice: {
    title: "Voice Assistance",
    intro:
      "Press the microphone, speak your question and Sahkar Saathi will show the answer and read it aloud.",
    chooseLanguage: "Choose the language you will speak",
    start: "Start speaking",
    stop: "Stop listening",
    listening: "Listening… please speak now.",
    idle: "Press the microphone button and ask your question.",
    heard: "You said",
    answer: "Answer",
    readAloud: "Read aloud",
    stopReading: "Stop reading",
    sampleTitle: "Try text-to-speech",
    sampleText: "Hear a sample greeting in the selected language.",
    playSample: "Play sample",
    examplesTitle: "You can ask, for example",
    notSupported:
      "Voice input is not available in this browser. Please use Google Chrome or Microsoft Edge, or type your question in the chatbot.",
    ttsNotSupported: "Reading aloud is not available in this browser.",
    noVoice:
      "This device does not have a voice installed for the selected language, so the answer cannot be read aloud. You can still read it on screen.",
    micDenied: "Microphone permission was not given. Please allow the microphone and try again.",
    micFailed: "Sorry, your voice could not be understood. Please try again.",
    goToChat: "Open chatbot",
  },
  extra: enExtra,
};

export type Dict = typeof en;
