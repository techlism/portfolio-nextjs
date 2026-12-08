// Single source of truth for the NeatSMS pages (landing, privacy policy, projects list).
// Facts come from the NeatSMS repo: publishing/PLAY_CONSOLE.md, publishing/privacy-policy.md, gradle.properties.

export const neatsms = {
  name: "NeatSMS",
  tagline: "Your SMS, sorted.",
  developer: "Techlism Labs",
  packageName: "dev.techlism.neatsms",
  version: "1.3.0",
  supportEmail: "support.apps@techlism.com",
  siteUrl: "https://techlism.com/apps/neatsms",
  privacyUrl: "https://techlism.com/apps/neatsms/privacy",
  playUrl: "https://play.google.com/store/apps/details?id=dev.techlism.neatsms",
  // Flip to true once the app is published on Google Play; until then the page says "Coming soon".
  onPlayStore: false,
  policyEffective: "8 December 2026",
  title: "NeatSMS: private SMS app with spam filter and auto-sorted inbox",
  description:
    "NeatSMS is a free, private SMS app for Android. It sorts texts into tabs, puts verification codes on top, turns bank alerts into a spending summary and keeps spam out of your way. Nothing leaves your phone.",
};

export const features: { title: string; body: string; image?: { src: string; alt: string } }[] = [
  {
    title: "An inbox that sorts itself",
    body: "Every text goes to its place: Personal, Transactions, Codes (OTP), Updates and Promotions. Chats with people stay up front, bank and delivery updates get their own tabs, and promotional messages wait quietly until you want them.",
    image: {
      src: "/neatsms/listing-1.png",
      alt: "NeatSMS sorts text messages into tabs: Personal, Transactions, Codes, Updates and Promotions",
    },
  },
  {
    title: "Verification codes, one tap away",
    body: "OTPs and verification codes appear as a card at the top of your inbox with a Copy button, and can tidy themselves away after a day. No more scrolling for a six-digit code.",
    image: { src: "/neatsms/listing-2.png", alt: "One-tap copy for OTP and verification codes in NeatSMS" },
  },
  {
    title: "See where your money went",
    body: "Bank alerts and card messages become a monthly spending summary and bill reminders, read on your phone from the texts you already get. NeatSMS never connects to your bank.",
    image: { src: "/neatsms/listing-3.png", alt: "Monthly spending summary built from bank SMS alerts in NeatSMS" },
  },
  {
    title: "A spam filter that stays out of your way",
    body: "Promotional SMS and likely spam are filed away automatically. Block numbers, words, or anyone who isn't in your contacts.",
    image: { src: "/neatsms/listing-4.png", alt: "Promotional messages and spam kept in their own tab in NeatSMS" },
  },
  {
    title: "Search everything, even with typos",
    body: "Find any message in your whole history, even if you misspell it.",
    image: { src: "/neatsms/listing-5.png", alt: "Typo-tolerant search across all text messages in NeatSMS" },
  },
  {
    title: "Private by design",
    body: "Your messages never leave your phone. There is no NeatSMS server, no account, no ads, no analytics and no tracking. Sorting, code detection and learning all run on your phone.",
    image: { src: "/neatsms/listing-6.png", alt: "NeatSMS in dark mode: private, on-device messaging" },
  },
];

export const everythingElse = [
  "Photos, voice notes and contact cards (MMS)",
  "Scheduled, starred and pinned messages",
  "Dual SIM, delivery reports and group messages",
  "App lock with fingerprint, face or screen lock",
  "Light and dark mode that follow your phone's colours",
  "English and 19 more languages, including Hindi, Bengali, Tamil, Telugu, Spanish, Portuguese and Arabic",
];

export const faq: { q: string; a: string }[] = [
  {
    q: "Does NeatSMS upload my messages?",
    a: "No. Your messages never leave your phone. There is no NeatSMS server, no account and no analytics.",
  },
  {
    q: "How does NeatSMS sort my messages?",
    a: "A small model on your phone sorts each text into Personal, Transactions, Codes, Updates or Promotions. Move a message to another tab and it learns from that, on your phone.",
  },
  {
    q: "Can NeatSMS block spam texts?",
    a: "Yes. Promotional messages and likely spam go to their own tab, and you can block numbers, words or anyone not in your contacts.",
  },
  {
    q: "Is NeatSMS free?",
    a: "Yes. NeatSMS is free, with no ads.",
  },
  {
    q: "Why does it need to be my default SMS app?",
    a: "Android only lets the default SMS app send and receive text messages. You can switch back to your previous messaging app at any time.",
  },
];
