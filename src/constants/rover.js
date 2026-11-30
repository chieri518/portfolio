import designDesk from "../assets/rover/design-desk.jpg";
import designDeskV1 from "../assets/rover/design-desk-v1.jpg";
import introV1 from "../assets/rover/intro-v1.jpg";
import guide from "../assets/rover/guide.jpg";
import introFilm from "../assets/rover/intro-film.jpg";
import debrief from "../assets/rover/debrief.jpg";
import moonDrive from "../assets/rover/moon-drive.jpg";
import marsDrive from "../assets/rover/mars-drive.jpg";
import titanDrive from "../assets/rover/titan-drive.jpg";
import dashboard from "../assets/rover/dashboard.jpg";
import demoVideo from "../assets/rover/demo.mp4";
import demoPoster from "../assets/rover/demo-poster.jpg";

// The title screen, with NASA's Blue Marble Earth on the horizon
export { default as roverCover } from "../assets/rover/cover.jpg";
// 4:3 crop of the cover, to match the other Home page highlight cards
export { default as roverHighlight } from "../assets/rover/highlight.jpg";
export { designDesk as roverDesignDesk };

export const roverHero = {
  eyebrow: "NASA Space Apps 2026 · 4th place, Mountain View · 3D Browser Game",
};

// The result at the local event, shown in the header under the buttons:
// what Space Apps is, then how we placed.
export const roverAward = {
  label: "Award",
  about:
    "NASA Space Apps Challenge is NASA’s annual hackathon. Over one weekend, teams at local events around the world take on challenges NASA sets, using its open data.",
  place: "4th place",
  result:
    "at the Mountain View regional, out of 29 teams, with 100+ participants and 50+ judges. (One place short of the Global Nominees...)",
};

// Why we built it, shown in a box under the header (photo and buttons).
export const roverWhy =
  "NASA’s Space Apps challenge asked for an interactive game for designing, managing and simulating a complete space mission, with engineering decisions, limited resources and visible consequences. We wanted players to feel those trade-offs by building a rover and driving it on real NASA terrain.";

export const roverLinks = [
  {
    label: "Play the game",
    href: "https://rover-engineer.vercel.app/",
    primary: true,
  },
  {
    label: "View on GitHub",
    href: "https://github.com/chieri518/rover-engineer",
  },
  {
    label: "Space Apps project page",
    href: "https://www.spaceappschallenge.org/2026/find-a-team/chococherry/?tab=project",
  },
];

// ── Demo video: our own file, with the YouTube upload linked underneath
export const roverDemo = {
  src: demoVideo,
  poster: demoPoster,
  youtube: "https://www.youtube.com/watch?v=kdl5uFApLek",
  title: "Rover Engineer: Design a Rover for the Moon, Mars and Titan",
};

// ── One mission: design → ticket → drive → debrief, then back to the design
// desk (roverLoop below)
export const roverPipeline = [
  { label: "Design", sub: "parts and a payload bay" },
  { label: "Launch ticket", sub: "set by mass and size" },
  { label: "Drive", sub: "on real NASA terrain" },
  { label: "Debrief", sub: "money earned and lessons" },
];

// The way back from the debrief to the design desk, drawn under the steps.
export const roverLoop = {
  label: "Back to the design desk",
  outcomes: ["Passed: on to the next world", "Failed: redesign and try again"],
};

export const roverTradeoffs = [
  {
    title: "Mass and size set the ticket",
    body: "A heavier or bulkier rover needs a pricier launch tier. Above the top tier, it can't launch at all.",
  },
  {
    title: "Mass changes the drive",
    body: "A heavier rover is slower, uses more energy per meter, sinks deeper in soft soil and can overload its frame.",
  },
  {
    title: "Bay space is shared",
    body: "Instruments, lights and a heater compete for a few mounting points. Every system you fit is an instrument you leave behind.",
  },
  {
    title: "Instruments decide the science",
    body: "A camera photographs viewpoints, a drill takes samples, a neutron spectrometer senses hidden hydrogen. Without the right one, the rover drives past the reward.",
  },
];

// ── How the design evolved: three stages, each with the decisions it made.
// A decision is { title, problem, decision }, plus optional media:
// `compare` ({ before, after }, each { src, alt, caption }) or `image`.
export const roverStages = [
  {
    when: "Day 1 · November 14",
    title: "Design on paper first",
    summary:
      "Before writing any code, we researched real rover engineering and NASA data and wrote a living design doc. Every later change went into that doc first, so we could always see why the game worked the way it did.",
    decisions: [
      {
        title: "Split who decides, not who codes",
        problem:
          "We both built with an AI coding assistant, so writing code wasn't the slow part. Deciding what the game should be, judging whether it felt right and playtesting were.",
        decision:
          "We split ownership along the game's two loops. Alvin owned the engineer's desk: parts, launch tickets and the economy. I owned the field: worlds, NASA terrain, driving, hazards and milestones. Either of us could build anything, but the owner made the call.",
      },
      {
        title: "Make the launch the puzzle",
        problem:
          "The brief asked for engineering decisions under limited resources. With only a parts budget, the answer is always the same: buy the best parts you can afford.",
        decision:
          "Like NASA's Commercial Lunar Payload Services, REL buys each rover a seat on someone else's launch, priced in tiers by mass and size. A rover just over a tier limit pays much more, so players trim parts, or decide the extra capability is worth the jump.",
      },
      {
        title: "One new lesson per world",
        problem:
          "Mars and Titan had to feel different from the Moon, not just look different, without burying players in new rules.",
        decision:
          "Each world adds one constraint. The Moon is mass versus cost. Mars adds night: lights on or sleep, and a heater or freeze. Titan takes solar power away, so the battery is the whole budget. All three share one design desk, so players carry what they learned forward.",
      },
    ],
  },
  {
    when: "Day 2 · November 15",
    title: "Playable, playtested, submitted",
    summary:
      "Early on day two, the Moon played all the way from the design desk to the debrief. Playing it showed us what the design doc couldn't. We fixed what felt wrong, added Mars and Titan, and submitted that night.",
    decisions: [
      {
        title: "Exploring, not reading a map of answers",
        problem:
          "The minimap showed the whole 8 km map from the start, so players could see every site and drive straight to it. There was nothing left to explore.",
        decision:
          "The minimap now starts small around the lander and grows as the rover explores. Sites appear only when the rover gets close, and the ice is never marked. Orbital survey leads, taken from real LOLA and LROC data, give only a rough direction and distance.",
      },
      {
        title: "A fast game without a bouncy rover",
        problem:
          "Driving runs several times faster than real, so a mission fits in minutes. At that speed, small bumps threw the rover into the air, with hops of up to 2.7 m.",
        decision:
          "Speeding time up by 4× makes accelerations 16× larger. So while its wheels are off the ground, the rover falls at 16× gravity, and climbing and grip stay the same. Air time over 18 km of test driving fell from 13.7 s to 2.5 s. We kept it as a rule, air gravity = speed-up squared, so when driving later went to 6×, the fix followed (36×).",
      },
      {
        title: "Generous beats perfectly balanced",
        problem:
          "In our playtest, milestones were too hard to earn. The rover couldn't get anywhere in time, sites were far and hard to find, and one milestone left you far below the money needed for Mars.",
        decision:
          "We wrote down a first-time player: half of top speed, routes 1.5× the straight line, no knowledge of the map. Then we tuned for them: driving went from 4× to 6× real speed, sites reveal from 400 m instead of 250 m, and science rewards doubled. Idling by the lander still fails; instruments carry the win.",
      },
      {
        title: "No single best rover",
        problem:
          "If one build beat all the others, the design desk would stop being a puzzle. Players would find it once and never think about trade-offs again.",
        decision:
          "A balance report scores every possible build and lists any that another build beats on every count. On the Moon, a light camera scout, a drill geologist and a cold-proofed ice hunter can each pass, doing different jobs on different routes.",
      },
      {
        title: "Titan is about surviving, not money",
        problem:
          "Titan is the last world. A money target there would leave a player stuck on the final mission with nowhere to go, and money isn't Titan's lesson anyway.",
        decision:
          "Titan passes if the rover is still running after its 15 minutes. A lost rover can retry or end the campaign. Either way, the campaign closes on a stats dashboard for all three missions, so the ending is a summary of what you did, not a pass mark.",
        image: {
          src: dashboard,
          alt: "The end-of-campaign dashboard, with headline stats, one card per mission, and balance and milestone charts",
          caption: "The campaign dashboard that replaced the final pass mark.",
        },
      },
    ],
  },
  {
    when: "After submission",
    title: "Clear for a first-time player",
    summary:
      "We kept working after the deadline to improve the game. Most of what got in the way was reading: too much text before the first drive, a desk that buried the numbers that mattered, and a busy mission screen.",
    image: {
      src: introFilm,
      alt: "A still from the intro film: the REL lander on the Moon with Earth above the horizon",
      caption: "A wordless 39-second intro film now opens every new campaign.",
    },
    decisions: [
      {
        title: "One text instead of two",
        problem:
          "A new campaign opened with three Welcome to REL cards on a blank screen, then a four-page design tutorial. Players read two texts before touching a part, and the first had nothing to look at.",
        decision:
          "I replaced both with an intro film and then one Rover Operations Guide that opens over the design desk, so the rover and the lab show behind it. I cut it to half its length, then to three short pages that each fit on one screen: who REL is, how missions are funded, and how to design a rover.",
        compare: {
          before: {
            src: introV1,
            alt: "The old Welcome to REL intro: a text card on an empty dark screen",
            caption: "At submission: text cards on an empty screen",
          },
          after: {
            src: guide,
            alt: "The Rover Operations Guide open over the Moon design desk",
            caption: "Now: one guide over the desk",
          },
        },
      },
      {
        title: "Numbers you read at a glance",
        problem:
          "The desk was a long form. Part cards were paragraphs, and the specification sheet spoke in sentences such as “The rover exceeds the Small tier's mass limit by 15 kg.” Lights and a heater had slots of their own, so they never cost the player any science.",
        decision:
          "Alvin rebuilt the desk as a parts editor. The 3D rover fills the screen, each part is a thumbnail rendered from the real model, and the specification became bars, a ticket-tier chip and four tiles. Lights and the heater moved into the payload bay, where they take mounting points from instruments.",
        compare: {
          before: {
            src: designDeskV1,
            alt: "The design desk at submission: text-heavy part cards on the left and a specification sheet of sentences on the right",
            caption: "At submission: part cards and a sheet of sentences",
          },
          after: {
            src: designDesk,
            alt: "The redesigned desk: part thumbnails in tabs on the left, the 3D rover in the middle, and a specification panel of bars and tiles on the right",
            caption: "Now: a parts editor with a glanceable spec",
          },
        },
      },
      {
        title: "A part never gets harder to use",
        problem:
          "On Mars, the X-ray spectrometer needed the robotic arm and refused to read on slopes. A player who had used it freely on the Moon would reasonably ask why it suddenly couldn't.",
        decision:
          "We made it a rule: a part carried over from an earlier world never gets harder to use. The X-ray works on its own everywhere, and the arm became an optional upgrade. It reaches farther and grinds the rock surface first, as Perseverance's arm does for PIXL, so readings pay 50% more.",
      },
      {
        title: "Show the outcome first",
        problem:
          "The debrief was one long column, so you scrolled a long way to find out whether you'd passed. During a mission, a paragraph of controls stayed on screen, and milestone cards faded before you could keep count.",
        decision:
          "Alvin split the debrief into tabs that open on the result and the money. The controls moved into the help as key caps, and a small milestone list now keeps the running total during the drive.",
        image: {
          src: debrief,
          alt: "The tabbed mission debrief after a Moon round that fell short of the pass mark",
          caption:
            "The debrief opens on the outcome. A short round restarts, and the engineering notebook keeps what the rover learned.",
        },
      },
      {
        title: "One clock for every world",
        problem:
          "The Moon ran about 2.7 times faster than Mars and Titan, covering 14 Earth days in 5 minutes. Players couldn't compare how long a Mars sol or a Titan day really is.",
        decision:
          "Every world now runs at about one Earth day per minute, so the Moon covers its first 5 days. I tested seven Sun start points against the real terrain and kept the one that saved the opening view, the lit route, moving shadows and a chance to photograph Earth.",
      },
    ],
  },
];

// ── Three worlds, each adding one new constraint ─────────────────────
export const roverWorlds = [
  {
    name: "The Moon",
    site: "de Gerlache crater rim, near the south pole",
    time: "5 min · 5 Earth days of daylight",
    lesson: "Mass versus cost",
    image: moonDrive,
    alt: "The rover on the Moon at the de Gerlache crater rim, just after photographing Earth on the horizon",
    caption:
      "The low Sun circles the horizon, so shadows sweep across the land and a good charging spot can go dark. Earth sits low on the horizon, ready to photograph. Permanently shadowed craters hide water ice in deep cold, but only a rover with lights and a heater can go in for it.",
  },
  {
    name: "Mars",
    site: "Jezero crater floor",
    time: "10 min · 10 sols",
    lesson: "Energy through day and night",
    image: marsDrive,
    alt: "The rover driving on Mars in Jezero crater in the afternoon",
    caption:
      "The terrain is real Jezero crater, landing about 500 m from Perseverance's 2021 site. Each sol ends in a cold night: keep the lights on and drain the battery, or sleep until dawn. Without a heater, the rover freezes on the first night, and a forecast dust storm cuts solar power to a third.",
  },
  {
    name: "Titan",
    site: "Shangri-La dunes near Selk crater",
    time: "15 min · one Titan day (about 16 Earth days)",
    lesson: "A fixed power budget in deep cold",
    image: titanDrive,
    alt: "The rover in methane rain on Titan with its floodlights on, reaching dawn after the long night",
    caption:
      "Sunlight is too weak for solar panels, so the battery is the whole energy budget, and the goal is to survive the long night. Methane raindrops fall about six times slower than rain on Earth, the ground darkens when wet, and rounded water-ice pebbles lie on the firm ground, like the ones Huygens photographed in 2005.",
  },
];

export const roverNasaData = [
  {
    title: "Terrain",
    body: "The drivable 8 km × 8 km Moon map is the real de Gerlache rim from LRO's laser altimeter (LOLA), with real mountains on the horizon. Mars uses a 1 m HiRISE elevation model of Jezero crater.",
  },
  {
    title: "Light and cold",
    body: "Shadows are computed from the real topography and checked against LOLA illumination maps, with a mean error of 1.5 percentage points. The permanent-shadow map places the cold zones and the hidden ice.",
  },
  {
    title: "Imagery",
    body: "The Moon's ground is an LROC Narrow Angle Camera mosaic, and Mars uses HiRISE imagery. The title screen's Earth is NASA's Blue Marble, drawn south up, as it looks from the Moon's south pole.",
  },
  {
    title: "Solar flares",
    body: "Each flare is one of the 20 strongest X-class events from 2010 to 2026 in NASA's DONKI database, named by class and date. Power down or hide in shadow.",
  },
  {
    title: "Soil",
    body: "Wheel sinkage, slip and getting stuck follow the Apollo 15 Lunar Roving Vehicle results (NASA TR R-401).",
  },
  {
    title: "History",
    body: "Optional facts on milestones and in the debrief cite NASA sources. A failed mission is compared with a real rover that met a similar fate.",
  },
];

// ── Who built what (from the merged pull requests) ───────────────────
export const roverMyWork = [
  "Took the game from an empty repo to a full, playable Moon mission: the design desk, the NASA terrain pipeline, driving physics, hazards, solar flares, milestones and the debrief",
  "Built the Mars mission on real Jezero crater terrain, with day and night, cold nights and dust storms",
  "Built the Titan mission, its survival goal and the end-of-campaign stats dashboard, and Titan's look: methane rain, wet ground, ice pebbles and headlight beams in the haze",
  "Modeled the rover in code, with a live 3D preview on the design desk, and the explore-to-reveal minimap",
  "After submission: the intro film, the Rover Operations Guide, one clock for every world, and music and sound synthesized live in the browser (the rover is silent on the airless Moon)",
];

export const roverTeammateWork = [
  "The payload bay, part relationships and the engineering notebook",
  "The story: site context for each world and the campaign beats between missions",
  "New Moon sites and instrument milestones, plus the generous balance pass",
  "Mars rover engineering: four new instruments, 20 new milestones and new sites",
  "After submission: the desk as a parts editor, the milestone list, clearer mission help and the tabbed debrief",
];

export const roverStack = [
  {
    stage: "Game",
    engine: "TypeScript + Vite",
    notes:
      "Game numbers and text live in JSON; the rules have no rendering code",
  },
  {
    stage: "3D rendering",
    engine: "Three.js",
    notes:
      "Terrain chunks load as the rover drives; the rover is modeled in code",
  },
  {
    stage: "Physics",
    engine: "Rapier",
    notes: "Wheels, suspension, slopes, sinkage and rollover",
  },
  {
    stage: "Sound",
    engine: "Web Audio API",
    notes: "Music and effects synthesized live, with no audio files",
  },
  {
    stage: "Intro film",
    engine: "Three.js in headless Chrome",
    notes: "Rendered offline from code, with its own synthesized score",
  },
  {
    stage: "NASA data pipeline",
    engine: "Python (rasterio, NumPy)",
    notes: "Turns LOLA, LROC, HiRISE and DONKI data into game files",
  },
  {
    stage: "Tests",
    engine: "Vitest",
    notes: "About 1,060 tests on the game rules",
  },
  {
    stage: "AI coding assistant",
    engine: "Claude Code",
    notes: "Used alongside our own design, review and playtesting",
  },
  {
    stage: "Hosting",
    engine: "Vercel",
    notes: "rover-engineer.vercel.app",
  },
];

export const roverFutureIdeas = [
  "Titan's own instruments, parts and milestones. Mars has its own now; Titan still borrows the Moon's",
  "An unlock tree, so research points earned by doing science unlock new parts",
  "Richer worldbuilding and story between the three missions",
];
