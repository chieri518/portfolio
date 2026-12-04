import demoVideo from "../assets/dailyprint/demo.mp4";
import demoPoster from "../assets/dailyprint/demo-poster.jpg";
import customizeShot from "../assets/dailyprint/customize.jpg";
import boothPhoto from "../assets/dailyprint/booth.jpg";

export { default as dailyPrintCover } from "../assets/dailyprint/cover.jpg";

export const dailyPrintHero = {
  eyebrow: "Personal Build · AI Agent · Web App",
  // Why I built it, shown in a box under the header (photo).
  why: "News apps never end. A newspaper does: it has a fixed number of pages, a layout, and an editor who decides what matters and what gets cut. I wanted that experience back, made just for one reader, and on real paper.",
};

// ── Demo video: { src, poster }, shown by DemoVideo in CaseStudy.jsx
export const dailyPrintDemo = { src: demoVideo, poster: demoPoster };

// "How it works" diagram, following the Demo Day poster: two inputs feed the
// edition workflow; after printing, the archive serves the printer box and
// the Paper page, and what you've read feeds back into tomorrow's Write step.
export const dailyPrintFlow = {
  inputs: [
    {
      label: "Your paper",
      via: "from Customize",
      sub: "sections, tone, sources",
    },
    {
      label: "The day",
      via: "Open-Meteo · Google Calendar",
      sub: "weather and birthdays",
    },
  ],
  steps: [
    {
      label: "1. Research",
      via: "Claude Sonnet",
      sub: "every section at once",
    },
    {
      label: "2. Write",
      via: "Opus, Sonnet or Haiku",
      sub: "only what’s new to you",
    },
    {
      label: "3. Draw",
      via: "OpenAI or Google",
      sub: "illustration and comic",
    },
    { label: "4. Fit", via: "Chromium", sub: "rewrites what doesn’t fit" },
    { label: "5. Print", via: "PDF", sub: "same pages on screen" },
  ],
  archive: {
    label: "The archive",
    via: "Supabase",
    sub: "sign-in, editions and PDFs",
  },
  printerBox: {
    label: "The printer box",
    via: "a Mac or Raspberry Pi",
    sub: "prints at your time",
  },
  paperPage: {
    label: "The Paper page",
    via: "read on the web",
    sub: "tap + to follow a story",
  },
  history: {
    label: "What you’ve read",
    via: "the last 14 days",
    sub: "and stories you follow",
  },
  note: "Each edition is a durable workflow: every step is saved, so a restart carries on where it left off. About 5 minutes and $1.50 of Claude calls, with Opus writing.",
};

// ── Decisions that shaped it, in three groups, drawn by DecisionGroups in
// CaseStudy.jsx. A decision is { title, problem, decision }, plus an
// optional `image` ({ src, alt, caption }).
export const dailyPrintDecisionGroups = [
  {
    title: "Reader experience",
    decisions: [
      {
        title: "Ready-made layouts",
        problem:
          "My first Customize page let readers build free columns and pick Short, Medium or Long for each story. It hid its own rules: a column could look full but still offer a + button, and sizes changed behind the reader's back.",
        decision:
          "I replaced it with 8 ready-made page layouts on a 3-column grid. Readers drag sections into spots, the spots a section fits light up while it's dragged, and each spot shows about how many words it holds. Every page looks designed, whatever the reader picks.",
        image: {
          src: customizeShot,
          alt: "The Customize page: a list of sections on the left, two newspaper pages with sections placed in their spots, and a settings panel on the right",
          caption:
            "Customize: drag a section onto a page, and each spot shows about how many words it holds.",
        },
      },
      {
        title: "No waiting in the dark",
        problem:
          'Readers waited several minutes with no news, then saw "Failed" with no reason. Worse, a lost workflow left its paper stuck forever, and a stuck paper stopped the next morning\'s paper from being scheduled.',
        decision:
          "The Paper page now shows each stage (researching, writing, drawing, fitting and printing), saved by the same query that already checks for Stop, so it costs nothing extra. A sweep fails any paper stuck writing for 10 minutes, about twice a normal edition, while there's still time to notice.",
      },
      {
        title: "Longer stories at 9pt",
        problem:
          "Once the fitting step cut text instead of shrinking it, stories came out shorter than in my early editions. They read like briefs, not a newspaper.",
        decision:
          "Story text went to 9pt, like a real paper. I measured that it holds 1.22 times as much text, about 25% more room per story, and research now gathers fuller notes on the few stories that matter most. Each edition saves its text size, so older papers still show exactly as they were printed.",
      },
    ],
  },
  {
    title: "AI governance",
    decisions: [
      {
        title: "Pictures that are safe to print",
        problem:
          "News photos are copyrighted, and an illustration of a tragic story on a cheerful morning paper would feel wrong.",
        decision:
          "Every picture is AI-drawn in black-and-white pen and ink. The editor only illustrates a light or neutral story, and skips the illustration on a heavy news day. The comic is a gentle, non-partisan joke starring a cast the reader describes, never real people.",
      },
      {
        title: "A memory that helps you finish",
        problem:
          "The paper had no memory, so a big story was retold in full every day. Adding memory raised a harder question: what is it for? News feeds remember you to keep you reading.",
        decision:
          "I wrote down the goal: caught up, and done. Memory decides what to leave out, never what to add. Before research, the paper recalls the last 14 days as threads of stories. Research looks for other news, and the editor writes only what's new, with a line of background, but never drops an important development to avoid a repeat. The memory is small, so it goes into the prompt whole rather than into a search index.",
      },
      {
        title: "Measure the page, then write to it",
        problem:
          "The first real edition wrote 40% more than the page could hold, and stories were cut off mid-sentence. Fixed word counts went the other way and left gaps. A model can't judge its own length, and my first estimate of what fits was badly off: it offered one wide, short spot room for three stories when it held barely a line.",
        decision:
          "I measured instead. I drew every layout on both paper sizes and found how much text each spot really holds, within 4% on average across 132 sizes. Each story's length now comes from its spot. After a first layout, a single rewrite shortens what overflowed or lengthens what left a gap, only when needed, and small fillers like a quote of the day use what's left, the way real papers do.",
      },
      {
        title: "The code sets the shape, the editor writes to it",
        problem:
          "The page plan was a menu: the editor chose how many stories each section got, under rules that pulled different ways (fill 85 to 100%, never pad, prefer fewer and fuller stories, keep follow-ups short). In one day it wrote a story for an illustration it then left out, and cut a section's second story to one sentence.",
        decision:
          "The code now sets each section's shape from the size of its spot: one story, or a main story and shorter ones, each with a length. The editor follows one rule: write to the length, give or take a tenth, and never pad. The writing rules went from 13 to 9, each stated once.",
      },
    ],
  },
  {
    title: "Architecture and cost",
    decisions: [
      {
        title: "One switch to stop a paper",
        problem:
          "An edition takes minutes, too long for a web request, and a restart halfway would pay for every AI call again. My first Stop button saved each workflow's ID, which tied the shared database to a process on one machine.",
        decision:
          "Each edition runs as a background workflow whose steps save as they finish, so a restart carries on where it left off. The edition's status in the database is the only control: Stop changes it, and the workflow checks it before each costly step.",
      },
      {
        title: "Printing at home, with nothing exposed",
        problem:
          "The paper has to be made while my computer sleeps, and printed on an old laser printer at home without opening my home network to the internet.",
        decision:
          "Editions are made in the cloud and wait for their print time. A Raspberry Pi Zero next to the printer asks every 2 minutes whether a paper is ready, prints it and reports back. It proves who it belongs to with a secret key that's stored only as a hash, and a paper that can't print within an hour is skipped.",
      },
      {
        title: "One drawing for paper and screen",
        problem:
          "A web version would drift from the printed paper, since each browser wraps and hyphenates text differently. Saving a finished HTML snapshot kept them alike, but a snapshot can't grow features like following a story.",
        decision:
          "The web page and the PDF are drawn by the same React components. Printing measures the fit (font sizes, what goes where) and saves it with the edition, and the web page draws with it, line for line. Text is hyphenated in code, so every browser breaks lines the same way.",
      },
      {
        title: "A public site that costs nothing to visit",
        problem:
          "Every paper costs real money, so I couldn't let anyone who found the site make one. A separate demo site would be a second thing to keep working.",
        decision:
          "One deployment for everyone. Anyone can sign in and customize, only invited readers can make papers, and everyone else sees sample papers instead of an empty page. The printer box now runs on a Mac or any Linux computer, with its printer settings kept on the box, and the code is MIT-licensed.",
      },
      {
        title: "Spend where the quality comes from",
        problem:
          "Research was most of an edition's cost. On Opus with 6 web searches, one section cost $0.47, so five sections came to about $2.40 of a $3.24 paper.",
        decision:
          "Research only collects facts, so it moved to Sonnet at about half the price, with at most 3 searches, one call per section, all at once. The writing is where the quality comes from, so the reader picks its model in Customize: Opus writes best, Sonnet costs about half as much, and Haiku less still.",
      },
    ],
  },
];

// ── Demo Day: the pitch, the booth photo, and how I got the app ready for
// visitors. Shown by DemoDay in DailyPrint.jsx.
export const dailyPrintDemoDay = {
  intro:
    "I pitched Daily Print at Carnegie Mellon University Silicon Valley's Advanced AI Entrepreneurial Pitch event.",
  pitch:
    "I pitched it to people from organizations like IEEE, venture capital firms and a news editor, among other visitors. Rather than only hear about it, each of them could make a paper of their own.",
  prep: [
    {
      title: "Temporary access through a Cloudflare tunnel",
      body: "The app ran on my laptop and wrote with Claude Code, so there was no deploy two days before the event and no API key to manage. A Cloudflare tunnel gave visitors' phones temporary access to it. The QR code on the poster pointed at daily-print.vercel.app, which sent visitors on to the tunnel for the day only.",
    },
    {
      title: "A paper in 30 seconds, on a phone",
      body: "My page editor was hard to use on a phone, so guests got a quick setup instead: a paper name, a city, and up to 3 topics and 3 extras, tapped as chips. The code lays out two pages from those, and I checked that every combination fits on both paper sizes.",
    },
    {
      title: "Guests, not accounts",
      body: "Visitors signed in with just a name and email, which double as the waitlist. One paper each let about 15 visitors fit within my Claude limit, and a paper started at the laptop printed by itself on the printer next to it.",
    },
  ],
  image: {
    src: boothPhoto,
    alt: "The Daily Print booth at Carnegie Mellon University: a large printed poster laid out as a newspaper front page on an easel, next to a table with a laptop and a laser printer",
    caption:
      "My booth: the poster, laid out as a front page, and the laptop and printer that printed the papers visitors started there.",
  },
};

export const dailyPrintStack = [
  {
    stage: "Web app",
    engine: "Next.js on Vercel",
    notes: "Paper, Editions and Customize pages",
  },
  {
    stage: "Accounts and data",
    engine: "Supabase",
    notes: "Google sign-in, Postgres with row-level security, PDF storage",
  },
  {
    stage: "Background jobs",
    engine: "Workflow SDK",
    notes: "Resumable, step-by-step edition runs and scheduled papers",
  },
  {
    stage: "Research and writing",
    engine: "Claude (Sonnet + reader's choice)",
    notes:
      "Sonnet researches each section; Opus, Sonnet or Haiku writes the stories",
  },
  {
    stage: "Pictures",
    engine: "OpenAI image model",
    notes: "Front-page illustration and the comic strip",
  },
  {
    stage: "Weather and birthdays",
    engine: "Open-Meteo, Google Calendar",
    notes: "Five-day forecast and almanac; birthdays never go to the AI",
  },
  {
    stage: "Puzzles",
    engine: "Code-generated grids",
    notes: "Sudoku, mini crossword, word search, jumble, news quiz",
  },
  {
    stage: "Layout and PDF",
    engine: "Headless Chromium",
    notes: "US Letter or A4, black and white",
  },
  {
    stage: "Printer box",
    engine: "Mac or Raspberry Pi + CUPS",
    notes: "Mine: a Pi Zero W and an HP LaserJet P1102w over USB",
  },
];

export const dailyPrintFutureIdeas = [
  "Make every paper in the cloud, so it prints by itself every morning without my laptop",
  "Grow the memory into a picture of each reader: what they know, care about and have already been told",
  "New sections from real newspapers: horoscope, your sports teams, a markets watchlist and today's agenda",
];
