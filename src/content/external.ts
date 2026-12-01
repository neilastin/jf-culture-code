/**
 * External showcase prototype (branch: external-showcase).
 * Copy and data for the three new Parts aimed at people outside Journey Further:
 * candidates (Part 6), the wider industry (Part 7) and clients (Part 8).
 *
 * This is prototype copy, written from the company context pack. Anything
 * marked `confirm: true` is a plausible proposal that still needs checking
 * with the People team before it goes anywhere public; it shows a small
 * "To confirm" chip on the page. Placeholder numbers use [square brackets].
 * No named people, by design.
 */

export type Audience = "candidates" | "industry" | "clients";

export const audienceMeta: Record<Audience, { label: string; tag: string; chip: string }> = {
  candidates: { label: "For candidates", tag: "bg-teal", chip: "Thinking of joining" },
  industry: { label: "For the industry", tag: "bg-gold", chip: "The most admired agency" },
  clients: { label: "For clients", tag: "bg-[#c9c6ff]", chip: "Why it matters to clients" },
};

/* ------------------------------------------------------------------ */
/* Chapter openers                                                     */
/* ------------------------------------------------------------------ */

export const chapters = {
  joinUs: {
    id: "join-us",
    part: "Part 6",
    heading: "Thinking of Joining?",
    lead: "You've read the Code. Here's everything else we'd want to know if we were in your shoes.",
    body: "The deal, how you'll grow, and exactly what happens after you hit apply. No small print, no guessing.",
  },
  mostAdmired: {
    id: "most-admired",
    part: "Part 7",
    heading: "Most Admired, In the Open",
    lead: "Admiration isn't something you can claim. It has to be earned, in public.",
    body: "So here's our working: the numbers we're happy to publish, the rituals we'd love you to steal, and the things we got wrong along the way.",
  },
  forClients: {
    id: "for-clients",
    part: "Part 8",
    heading: "Why Culture Wins Clients",
    lead: "Great culture isn't a nice-to-have. It's the reason the work is better.",
    body: "Values attract the best people. The best people build the best teams. The best teams do the thinking clients didn't know to ask for.",
  },
};

/* ------------------------------------------------------------------ */
/* Part 6a: The deal, in full                                          */
/* ------------------------------------------------------------------ */

export type DealItem = { id: string; big: string; small: string; title: string; detail: string; confirm?: boolean };

export const deal = {
  id: "the-deal",
  heading: "The Deal, in Full",
  lead: "What you actually get, in black and white. Pick where you'd be based.",
  regions: { uk: "UK", us: "US" } as const,
  items: {
    uk: [
      { id: "holiday", big: "25", small: "days", title: "Holiday, plus bank holidays", detail: "And we close between Christmas and New Year, on top of your 25." },
      { id: "health", big: "16", small: "sessions", title: "Private medical, mental health included", detail: "Vitality cover from passing probation: a GP within 48 hours and 16 mental health sessions a year." },
      { id: "pension", big: "4%", small: "matched", title: "Pension, matched", detail: "Salary sacrifice through Nest. Put in 4% and we match it." },
      { id: "office", big: "2", small: "office days", title: "Hybrid, with a company day", detail: "Two full days a week in the office. Thursday is the day everyone's in." },
      { id: "sabbatical", big: "3", small: "months", title: "Sabbatical after three years", detail: "Up to three months, unpaid, to go and do the thing you've always talked about." },
      { id: "parental", big: "52", small: "weeks", title: "Maternity and adoption leave", detail: "With enhanced pay available, and enhanced paternity leave too." },
      { id: "volunteer", big: "1", small: "day", title: "Paid volunteering", detail: "A paid day every year to give back, with the team or a charity you choose." },
      { id: "extras", big: "£110", small: "set-up", title: "The extras", detail: "Home working kit, a dental and eyecare fund, Cycle 2 Work and a confidential assistance line." },
    ],
    us: [
      { id: "holiday", big: "25", small: "days PTO", title: "PTO, plus 13 public holidays", detail: "And a Christmas shutdown on top. Yes, that's a lot. That's the point." },
      { id: "health", big: "Group", small: "cover", title: "Health insurance", detail: "Group cover for eligible employees and their dependents." },
      { id: "dental", big: "2", small: "plans", title: "Dental and vision", detail: "After each plan's waiting period." },
      { id: "401k", big: "401(k)", small: "plan", title: "Retirement savings", detail: "A 401(k) after the plan's waiting period." },
      { id: "office", big: "2", small: "office days", title: "Hybrid in Hudson Square", detail: "Complimentary breakfast, afternoon snacks and a Thursday happy hour in the New York office." },
      { id: "bereavement", big: "10", small: "days", title: "Bereavement leave, paid", detail: "Ten paid days if you lose someone in your immediate family." },
      { id: "volunteer", big: "1", small: "day", title: "Paid volunteering", detail: "A paid day every year to give back." },
      { id: "referral", big: "$625", small: "referral", title: "Bring a friend", detail: "For every permanent hire you refer, once they pass their introductory period." },
    ],
  } satisfies Record<"uk" | "us", DealItem[]>,
  pay: {
    title: "Pay",
    body: "[Proposal] A salary range on every role we advertise, so you know before you apply.",
    note: "Research says around half of candidates won't apply without one.",
  },
  week: {
    heading: "A week with us",
    days: [
      { day: "Mon", where: "Home or office", note: "Dogs welcome in most offices today." },
      { day: "Tue", where: "Your team's day", note: "One of your office days lines up with your team." },
      { day: "Wed", where: "Home or office", note: "Heads down, or come in. Your call." },
      { day: "Thu", where: "Company day", note: "Everyone's in. Every office, every team.", highlight: true },
      { day: "Fri", where: "Friday Flex", note: "Sean Paul at 2:50pm. Friday Flex from 3pm.", highlight: true },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Part 6b: How you'll grow                                            */
/* ------------------------------------------------------------------ */

export type GrowthStop = { id: string; when: string; title: string; body: string; points: string[]; confirm?: boolean };

export const growth = {
  id: "how-you-grow",
  heading: "How You'll Grow",
  lead: "We promise to help you grow further and faster than you thought possible. Here's what that looks like on a calendar.",
  stops: [
    {
      id: "day-1",
      when: "Day 1",
      title: "A proper welcome",
      body: "Your kit is ready, your team knows you're coming, and you'll meet people from across the agency in your first week.",
      points: ["Kit and accounts set up before you arrive", "A buddy who isn't your manager", "Coffee with people outside your team"],
      confirm: true,
    },
    {
      id: "month-3",
      when: "Month 3",
      title: "Probation done, cover on",
      body: "Pass probation and private medical cover kicks in. In the UK your pension auto-enrols at three months too.",
      points: ["Private medical (UK)", "Pension auto-enrolment (UK)", "A review that looks forward, not back"],
    },
    {
      id: "any-time",
      when: "Any time",
      title: "Lead without permission",
      body: "You don't need a promotion to act like a leader. Got an idea to make the agency better? There's a form for that, and people who read it.",
      points: ["Ideas go straight to Ops and Tech", "Good ideas get platform, funding and backing", "Nobody waits for a to-do list"],
    },
    {
      id: "promotion",
      when: "Promotion window",
      title: "Apply for the next grade",
      body: "Promotion windows let you put yourself forward. Show impact, not activity, in eight slides or fewer.",
      points: ["Impact on revenue or efficiency", "Living the culture", "Personal growth", "Innovation or standout excellence"],
    },
    {
      id: "year-3",
      when: "Year 3",
      title: "Take a breath",
      body: "After three years you can take a sabbatical of up to three months. Then come back and journey further.",
      points: ["Up to 3 months, unpaid", "Your role waits for you", "Bring back new ideas"],
    },
  ] satisfies GrowthStop[],
  story: {
    label: "Example",
    quote: "[Placeholder] I joined as an Executive and I'm now leading a team of [n]. Nobody ever told me to wait my turn.",
    who: "[Role], [Office], joined [year]",
  },
};

/* ------------------------------------------------------------------ */
/* Part 6c: No surprises (hiring process and candid Q&A)               */
/* ------------------------------------------------------------------ */

export const hiring = {
  id: "no-surprises",
  heading: "No Surprises",
  lead: "Applying anywhere is nerve-racking. So here's exactly what happens, and the questions people are usually too polite to ask.",
  stagesNote: "Proposed process. To agree with the People team before going public.",
  stages: [
    { n: 1, title: "You apply", body: "A real person reads every application. No black holes: you'll hear back either way." },
    { n: 2, title: "A first chat", body: "Thirty minutes, both ways. Ask us anything, including salary." },
    { n: 3, title: "Show us how you think", body: "A short, realistic task. Never free work, and never longer than it needs to be." },
    { n: 4, title: "Meet the team", body: "Including the person you'd work for, and people you'd work alongside." },
    { n: 5, title: "The offer", body: "The full deal in writing, and time to think about it properly." },
  ],
  askHeading: "Questions you're too polite to ask",
  askIntro: "Tap a question. We'll answer it honestly.",
  questions: [
    {
      q: "How hybrid is hybrid, really?",
      a: "Two full office days a week in the UK. Thursday is the company day, and the other should line up with your team. You can ask for flexible working from day one.",
    },
    {
      q: "What's it actually like day to day?",
      a: "Informal, social and a bit irreverent. Everyone's on first-name terms with leadership, the dress code is relaxed, and there's a lot of laughing. The standards are high, though. Both things are true.",
    },
    {
      q: "Will I be stuck in one channel?",
      a: "No. We run as one team under one P&L, so SEO, paid, creative, data and the rest work on the same problems together. You'll learn a lot from people who do things you don't.",
    },
    {
      q: "What happens when I get something wrong?",
      a: "You put your hand up, and we fix it together. We care far more about how we solve a problem than finding someone to blame for it. That's written into our Code.",
    },
    {
      q: "Can I bring my dog?",
      a: "In Leeds, every day (dock side). Manchester on Mondays, Tuesdays and Fridays. London on Mondays, Wednesdays and Thursdays. New York, sadly not.",
    },
    {
      q: "Is it all work?",
      a: "Not even close. There's a monthly curry club with rotating captains, a music league where people mostly roast each other's taste, Friday Flex every week, and a summer day out that's become legendary.",
    },
  ],
  cta: { label: "See open roles", note: "[Link to careers page]" },
};

/* ------------------------------------------------------------------ */
/* Part 7a: The open scoreboard                                        */
/* ------------------------------------------------------------------ */

export type Score = { id: string; value: string; label: string; placeholder?: boolean };

export const scoreboard = {
  id: "open-scoreboard",
  heading: "The Open Scoreboard",
  lead: "Most agencies tell you their culture is great. We'd rather show you the numbers, and update them every quarter.",
  known: [
    { id: "founded", value: "2017", label: "founded in Leeds" },
    { id: "people", value: "180+", label: "specialists" },
    { id: "offices", value: "4", label: "offices, 2 continents" },
    { id: "pl", value: "1", label: "P&L. One team, no silos." },
  ] satisfies Score[],
  toPublish: [
    { id: "enps", value: "[+00]", label: "eNPS, from our monthly pulse survey", placeholder: true },
    { id: "promoted", value: "[00%]", label: "of senior roles filled from within", placeholder: true },
    { id: "tenure", value: "[0.0 yrs]", label: "average tenure", placeholder: true },
    { id: "gender", value: "[00:00]", label: "gender split in leadership", placeholder: true },
    { id: "volunteer", value: "[000]", label: "volunteer days taken this year", placeholder: true },
    { id: "promotions", value: "[00]", label: "promotions this year", placeholder: true },
  ] satisfies Score[],
  toggleOff: "Show what we'd publish",
  toggleOn: "Hide the proposals",
  footnote: "Bracketed figures are placeholders. The idea is to publish real ones each quarter, good or bad.",
};

/* ------------------------------------------------------------------ */
/* Part 7b: Rituals worth stealing                                     */
/* ------------------------------------------------------------------ */

export type Ritual = {
  id: string;
  name: string;
  when: string;
  story: string;
  steal: string[];
  colour: string;
  image: string;
};

export const rituals = {
  id: "rituals",
  heading: "Rituals Worth Stealing",
  lead: "Culture isn't a poster. It's the small, slightly daft things people actually turn up for. Here are ours. Take them.",
  stealLabel: "Steal this",
  stolen: "Copied. It's yours now.",
  items: [
    {
      id: "sean-paul",
      name: "Sean Paul Friday",
      when: "Every Friday, 2:50pm",
      story: "It started on a team night out when someone suggested Sean Paul to lift the mood. Now ten minutes of it plays across the office every Friday, right before Friday Flex.",
      steal: ["Pick one artist. Commit.", "Same time, every week", "Never explain it to new starters. Let them find out."],
      colour: "bg-lime",
      image: "Photo: the office mid-Sean Paul, someone dancing at their desk",
    },
    {
      id: "curry-club",
      name: "Curry Club",
      when: "Monthly, all offices",
      story: "A self-funded curry once a month. Each one has captains who make a speech, book the next one, order the sundries and split the bill.",
      steal: ["Rotate the captains", "Speeches are mandatory", "Whoever captains books the next one"],
      colour: "bg-gold",
      image: "Photo: a long table mid-speech, poppadoms everywhere",
    },
    {
      id: "music-league",
      name: "Music League",
      when: "Rolling, on Slack",
      story: "Everyone shares a track on a theme, everyone votes. It's mostly an excuse to savage each other's taste.",
      steal: ["One theme a round", "Anonymous until the votes are in", "Last place picks the next theme"],
      colour: "bg-teal",
      image: "Graphic: a league table of songs, with a few brutal comments",
    },
    {
      id: "friday-flex",
      name: "Friday Flex",
      when: "Every Friday, from 3pm",
      story: "The end of the week is yours. We built it in because people do their best work when they're not running on empty.",
      steal: ["Make it every week, not a perk", "Leaders go first", "Don't book meetings into it"],
      colour: "bg-mint",
      image: "Photo: laptops closing, coats going on, a dog heading for the door",
    },
    {
      id: "summer-smash",
      name: "Summer Smash",
      when: "Once a year",
      story: "Our summer day out. Zip wires, go-karts, white water rafting. And no, despite the rumour, we were never banned from Wales.",
      steal: ["Every office, same day", "Do something nobody's done before", "Take the rumours in good humour"],
      colour: "bg-[#c9c6ff]",
      image: "Photo: a raft full of soaked colleagues mid-rapid",
    },
    {
      id: "company-day",
      name: "Thursday Company Day",
      when: "Every Thursday",
      story: "Flexible working is brilliant. Disconnected working isn't. So one day a week, everyone's in, in every office.",
      steal: ["One shared day, not a rota", "Save the big moments for it", "Make lunch worth coming in for"],
      colour: "bg-lime-field",
      image: "Photo: a full office on a Thursday, standing-room only",
    },
  ] satisfies Ritual[],
};

/* ------------------------------------------------------------------ */
/* Part 7c: What we got wrong                                          */
/* ------------------------------------------------------------------ */

export const lessons = {
  id: "what-we-got-wrong",
  heading: "What We Got Wrong",
  lead: "Every agency has a highlight reel. Being Open means sharing the other bits too, and what we changed because of them.",
  flipHint: "Tap a card to see what we changed",
  label: "Example",
  items: [
    {
      wrong: "We organised ourselves by channel, and clients felt the seams.",
      changed: "We rebuilt as one team under one P&L. Specialists now work on the same problem, not hand it over the wall.",
    },
    {
      wrong: "Flexible working quietly turned into disconnected working.",
      changed: "We made Thursday the company day, and started investing deliberately in the moments that bring people together.",
    },
    {
      wrong: "We kept calling it an audit, when clients wanted a way forward.",
      changed: "Now it's an Opportunity Analysis and a Road Map. Less what's broken, more where we go next.",
    },
    {
      wrong: "We grew faster than our processes did.",
      changed: "We rebuilt how work flows from first scope to renewal, so nothing important lives in one person's head.",
    },
  ],
};

/* ------------------------------------------------------------------ */
/* Part 8a: The chain                                                   */
/* ------------------------------------------------------------------ */

export const chain = {
  id: "the-chain",
  heading: "Culture In, Results Out",
  lead: "It's not a slogan. It's a chain, and every link holds the next one up.",
  links: [
    { id: "values", title: "Values, genuinely lived", body: "Together, Open and Proactive aren't on a wall. They're how we hire, promote and make decisions." },
    { id: "people", title: "The best people want in", body: "Talent goes where it's trusted, backed and cared about. That's the whole point of High Standards, High Care." },
    { id: "stay", title: "And they stay", body: "People who stay build deep knowledge of your brand. You're not re-briefing a new team every six months." },
    { id: "team", title: "They work as one team", body: "One P&L means no channel turf wars. Search, social, creative and data solve your problem together." },
    { id: "proactive", title: "They bring the idea you didn't ask for", body: "Proactive is our edge. We lead clients, we don't just serve them." },
    { id: "results", title: "You get results", body: "", results: true },
  ],
  proof: [
    { brand: "Barbour", stat: "+109%", label: "non-brand traffic" },
    { brand: "Boots Hearingcare", stat: "+31%", label: "bookings, with a 20% CPA saving" },
    { brand: "Lusso", stat: "+52.5%", label: "non-brand traffic" },
  ],
  proofNote: "Proof points from the brand guidelines. Check before external use.",
  replay: "Play it again",
};

/* ------------------------------------------------------------------ */
/* Part 8b: Assemble the team                                          */
/* ------------------------------------------------------------------ */

export type Discipline = { id: string; label: string; colour: string };

export const assemble = {
  id: "assemble",
  heading: "Assemble Your Team",
  lead: "Pick a challenge. Watch who turns up. One team, one P&L, and every client gets a named analyst.",
  disciplines: [
    { id: "seo", label: "SEO", colour: "bg-teal" },
    { id: "pr", label: "Digital PR", colour: "bg-lime" },
    { id: "content", label: "Content", colour: "bg-mint" },
    { id: "ppc", label: "Paid Search", colour: "bg-gold" },
    { id: "social", label: "Paid Social", colour: "bg-[#c9c6ff]" },
    { id: "programmatic", label: "Programmatic", colour: "bg-lime-field" },
    { id: "creative", label: "Creative", colour: "bg-[#ffb3a7]" },
    { id: "cro", label: "CRO", colour: "bg-teal" },
    { id: "influencer", label: "Influencer", colour: "bg-lime" },
    { id: "data", label: "Data & Analytics", colour: "bg-mint" },
  ] satisfies Discipline[],
  challenges: [
    {
      id: "misread",
      label: "AI assistants keep misreading our brand",
      team: ["seo", "content", "pr", "data"],
      why: "Getting understood by machines means clear content, real authority and a way to measure it. Four specialisms, one plan.",
    },
    {
      id: "not-chosen",
      label: "People find us, but don't choose us",
      team: ["cro", "creative", "social", "data"],
      why: "Visibility isn't the same as preference. This team works on what happens after the click, and the creative that earns it.",
    },
    {
      id: "budget",
      label: "Our budget is spread thin across channels",
      team: ["ppc", "social", "programmatic", "data"],
      why: "One P&L means nobody's protecting their own channel. The money goes where it works hardest.",
    },
    {
      id: "launch",
      label: "We're launching somewhere new",
      team: ["seo", "pr", "influencer", "ppc", "creative"],
      why: "Being found from day one takes search, earned media, creators and paid, all moving at the same time.",
    },
  ],
  analyst: "Your named analyst",
  benchLabel: "On the bench (still in the conversation)",
  teamLabel: "Your team",
  idle: "Pick a challenge above",
  promise: "Same team, same table, same goal. No hand-offs between silos.",
};
