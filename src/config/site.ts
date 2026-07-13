// ============================================================================
// SITE CONFIG — everything content-related lives here.
// PLACEHOLDER values are marked clearly. Real values you gave me are filled in.
// ============================================================================

export const site = {
  brand: "PLAYHEAD",
  brandTagline: "Portfolio sites for video editors",

  // PLACEHOLDER — put the real link to your deployed demo template here.
  // Used for the "Live Demo" button and the preview iframe.
  demoUrl: "https://editor-black-five.vercel.app",

  // --- Hero ------------------------------------------------------------
  heroEyebrow: "FOR VIDEO EDITORS",
  heroHeadline: "Stop sending clients a Google Drive folder.",
  heroSubtext:
    "A cinematic, one-page portfolio with your reel, your brand, and your contact info — live on your own link in as little as an hour. No coding. No monthly website builder fees.",

  // --- Problem section ---------------------------------------------------
  problemHeadline: "Your work deserves better than a shared folder.",
  problems: [
    {
      title: "\u201CJust check my Drive folder\u201D",
      body: "Unlabeled files, no context, no branding — clients have to dig for the reel that actually convinces them.",
    },
    {
      title: "A messy Instagram grid",
      body: "Great for reach, terrible for a first impression when a client clicks your bio link mid-negotiation.",
    },
    {
      title: "No portfolio at all",
      body: "You've been meaning to build one for months. Wix and Squarespace want a monthly fee just to try.",
    },
  ],

  // --- What you get --------------------------------------------------------
  featuresHeadline: "What you actually get",
  features: [
    "A cinematic, one-page portfolio — your reel front and center",
    "4 video slots, embedded straight from YouTube",
    "Your Instagram and WhatsApp as direct contact buttons",
    "Fully responsive — looks sharp on phone and desktop",
    "Smooth-scroll, cinematic motion, built to feel premium",
    "Hosted live on your own shareable link (yourname.vercel.app)",
    "No code, no design work, no monthly builder subscription",
  ],

  // --- Template gallery ---------------------------------------------------
  templatesHeadline: "Pick your template",
  liveTemplate: {
    id: "TEMPLATE_01",
    name: "Cinematic Reel",
    tag: "AVAILABLE NOW",
    description:
      "Bold black-and-white theme with cinematic type and smooth motion. The template shown above.",
  },
  comingSoonTemplates: [
    {
      id: "TEMPLATE_02",
      name: "Studio Light",
      description:
        "A bright, minimal light theme for a cleaner, editorial feel.",
    },
    {
      id: "TEMPLATE_03",
      name: "Motion Grid",
      description:
        "A colorful, energetic grid layout for motion and social-first editors.",
    },
    {
      id: "TEMPLATE_04",
      name: "Minimal Mono",
      description:
        "Ultra-stripped-back, typography-only layout for a quiet, premium look.",
    },
  ],

  // --- Process ---------------------------------------------------------
  processHeadline: "How it works",
  process: [
    {
      timecode: "00:01",
      title: "Pay $3.99",
      body: "One-time payment. No subscription, no hidden cost.",
    },
    {
      timecode: "00:02",
      title: "Send your payment screenshot",
      body: "WhatsApp or email us the screenshot along with your name, Instagram, WhatsApp number, brand color, and 4 video links.",
    },
    {
      timecode: "00:03",
      title: "We build it",
      body: "Your details go straight into the template and it's deployed to your own live link.",
    },
    {
      timecode: "00:04",
      title: "Delivered — usually within an hour",
      body: "Maximum wait time is 14 hours. Most orders are delivered within the hour.",
    },
  ],

  // --- Pricing --------------------------------------------------------
  price: "$3.99",
  originalPrice: "$40",
  scarcityBadge: "Early Access Price",
  scarcityNote:
    "This price is only for the first templates sold on the site — it rises as more templates and features go live.",
  priceNote: "One-time payment. Yours to keep — no subscription.",
  paymentInstructionsIntro:
    "Pay using either option below, then send the payment screenshot so we can start building.",

  binancePay: {
    // PLACEHOLDER — replace with your real Binance Pay ID and QR code image.
    payId: "901198796", // PLACEHOLDER
    note: "Open Binance app → Pay → Send → enter the Pay ID below → amount $3.99.",
  },

  nayaPay: {
    number: "+92 317 5080524",
    note: "Open NayaPay → Send Money → enter the number below → amount equivalent to $3.99.",
  },

  screenshotWhatsapp: "923178296614", // used for the WhatsApp CTA link, digits only
  screenshotWhatsappMessage:
    "Hi! I just paid $3.99 for the portfolio template. Here's my payment screenshot:",
  screenshotEmail: "thekh4yam@gmail.com", // PLACEHOLDER — replace with your real email

  // --- FAQ --------------------------------------------------------------
  faqHeadline: "Questions, answered",
  faq: [
    {
      q: "Do I need any coding or technical skill?",
      a: "None. You send your videos and details, we build and host the site for you. You just get a link.",
    },
    {
      q: "Can I use my own videos and colors?",
      a: "Yes — send 4 YouTube video links, your Instagram, your WhatsApp number, and a brand color, and we build it around those.",
    },
    {
      q: "How long will it take?",
      a: "Maximum 14 hours after we verify your payment. Most portfolios are delivered within an hour.",
    },
    {
      q: "Where does the site live once it's done?",
      a: "It's deployed live on its own link (yourname.vercel.app) that you can share anywhere — client emails, Instagram bio, WhatsApp Business.",
    },
    {
      q: "Is this a subscription?",
      a: "No. $3.99 is a one-time payment for the build and initial hosting setup. There's no recurring charge from us.",
    },
    {
      q: "What if I don't like the result?",
      a: "Message us on WhatsApp and we'll make reasonable adjustments to get it right before calling it done.",
    },
  ],

  // --- Final CTA --------------------------------------------------------
  finalCtaHeadline: "Your next client shouldn't see a folder.",
  finalCtaSubtext: "$3.99. Live within the hour, most of the time.",
};

export type Site = typeof site;
