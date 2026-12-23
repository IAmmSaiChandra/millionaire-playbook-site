export const product = {
  name: "The 2027 Millionaire Playbook",
  priceUSD: 200,
  headline: "Make AI useful to your business.",
  intro:
    "Five practical ebooks for small-business owners. Find the constraint, build the right systems, and measure what changes.",
  contact: null,
  delivery: null,
  timing: null,
  checkout: { mode: "demo", provider: null },
  policies: { privacy: null, terms: null },
  books: [
    [
      "The AI|Advantage",
      "#ff602b",
      "Spot the opportunity",
      "Identify one task where AI could help. Decide what a useful result would look like before you test it.",
      "Which recurring task would you try first, and what would you compare it with?",
    ],
    [
      "The Growth|Bottleneck",
      "#b6a0ee",
      "Find the bottleneck",
      "Trace what happens between a new inquiry and a completed order. Look for the step that limits growth.",
      "If inquiries doubled tomorrow, where would work pile up?",
    ],
    [
      "The One-Person|Powerhouse",
      "#c0db58",
      "Build the workflow",
      "Decide what AI can draft, who checks the work, and what needs a human decision before it goes out.",
      "What must you verify before sending an AI-assisted quote?",
    ],
    [
      "The Revenue|Engine",
      "#77aff8",
      "Improve profitable sales",
      "Look at the work behind a sale. Consider how pricing, follow-up and delivery costs affect what you keep.",
      "Which orders bring in revenue but leave little margin?",
    ],
    [
      "The 90-Day|Breakthrough",
      "#ffcd43",
      "Run a 90-day plan",
      "Turn one change into a measured plan. Choose a starting number and decide when to review it.",
      "What would convince you to keep, change or stop the experiment?",
    ],
  ].map(([title, color, step, description, prompt]) => ({
    title,
    color,
    step,
    description,
    prompt,
    cover: null,
    pages: null,
    chapters: [],
    worksheets: [],
    excerpt: null,
  })),
  get faq() {
    return [
      [
        "What’s included?",
        `All five PDF ebooks in The 2027 Millionaire Playbook, sold together for ${this.priceUSD} USD.`,
      ],
      [
        "Is this a video course?",
        "No. You read the five ebooks and apply the ideas to your own business.",
      ],
      [
        "Who is it for?",
        "Small-business owners who already serve customers and can compare results before and after a change.",
      ],
      [
        "Do I need technical skills?",
        "The series is written for owners without a technical background. Bring a working knowledge of your customers, costs and daily operations.",
      ],
      [
        "Is the purchase recurring?",
        `No. The complete set costs ${this.priceUSD} USD once.`,
      ],
      ["How do I access the PDFs?", null],
    ];
  },
};
