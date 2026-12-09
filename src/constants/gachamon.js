// Content from the Fusion 360 design session. Print time and filament are
// the design's estimates, not slicer output.
// The machine photo, widened to 4:3 (its wall and table extended at the
// sides) so the header matches the other project pages.
import machinePhoto from "../assets/gachamon/cover.jpg";
// Fusion 360 viewport captures from the design session, cropped and
// compressed. The video is the 48 animation frames at 16 fps.
import mechanismVideo from "../assets/gachamon/mechanism.mp4";
import mechanismPoster from "../assets/gachamon/mechanism-poster.jpg";
import cutaway from "../assets/gachamon/mechanism-cutaway.jpg";
import knobCloseup from "../assets/gachamon/knob-closeup.jpg";
import exploded from "../assets/gachamon/exploded.jpg";
import model from "../assets/gachamon/model.jpg";
import earlierDraft from "../assets/gachamon/earlier-1-original-draft.jpg";
import earlierRedesign from "../assets/gachamon/earlier-2-first-redesign.jpg";
import earlierCoin from "../assets/gachamon/earlier-coin.jpg";
import earlierCoinCloseup from "../assets/gachamon/earlier-coin-closeup.jpg";

// Also the cover on the project card and in the page header.
export { machinePhoto as gachamonCover };

export const gachamonHero = {
  eyebrow: "Personal Build · Fusion 360 · 3D Printing",
};

// Why I made it, shown under the header.
export const gachamonWhy =
  "You rarely see a gachapon machine in the U.S., so I wondered: what if I made my own? When I pictured the capsule, the first ball that came to mind was a Poké Ball, and that's how it became a Pokémon-themed gachapon.";

export const gachamonLinks = [
  {
    label: "Watch how it works",
    href: "https://www.instagram.com/p/DgrhsquhP_H/",
    primary: true,
  },
  {
    label: "Capsule on MakerWorld",
    href: "https://makerworld.com/en/models/3686477-poke-ball-capsule-50-mm-screw-top-no-supports",
  },
];

// "How it works": the mechanism animation, one turn as boxes
// ({ label, via, sub }), then two close-ups ({ src, alt, caption }).
export const gachamonMechanism = {
  src: mechanismVideo,
  poster: mechanismPoster,
  alt: "Animation of the Fusion 360 model with the outer shell hidden: the knob turns, the rotor carries a capsule a quarter turn to the outlet, and the capsule drops onto the chute and rolls down into the dish",
  caption:
    "The Fusion 360 model with the shell hidden and a quarter cut away. One turn of the knob moves the rotor a quarter turn, and the capsule in that pocket drops onto the chute.",
};

export const gachamonFlow = [
  { label: "1. Turn", via: "the Poké Ball knob", sub: "one full turn" },
  {
    label: "2. Advance",
    via: "a 4:1 pin drive",
    sub: "the rotor turns one pocket",
  },
  { label: "3. Drop", via: "through the deck", sub: "one capsule falls out" },
  {
    label: "4. Roll",
    via: "down a 13° chute",
    sub: "out the door into a dish",
  },
];

export const gachamonCloseups = [
  {
    src: cutaway,
    alt: "The machine cut in half: capsules in the hopper above the rotor, a capsule on the sloped chute below, and one in the dish at the front door",
    caption:
      "Cut in half: about 17 capsules wait in the hopper and rotor, a stirrer keeps them from wedging over the pockets, and the chute runs to the dish at the front door. The roof lifts off to refill it.",
  },
  {
    src: knobCloseup,
    fill: true,
    alt: "The knob cut in half, showing its clutch, the drive lantern, a yellow ratchet pawl and the white drive pins under the rotor",
    caption:
      "Inside the knob: a slip clutch is designed to give way at about 1 N·m, so forcing a jam doesn't break a part, and a ratchet pawl (yellow) stops it turning backwards. The white pins under the rotor are the drive ring.",
  },
];

// "How it goes together": the model and the exploded view.
export const gachamonModel = {
  src: model,
  alt: "The whole Fusion 360 model from the front left: the red roof, the window band with capsules inside, and the porch with its dish",
  caption: "The finished model in Fusion 360",
};

export const gachamonExploded = {
  src: exploded,
  alt: "Exploded view of the machine in five labeled layers: roof lid and ridge, window band and top ring, upper unit (hopper), mechanism cassette, and base, chute and porch",
  caption: "Exploded: the five assemblies, from the roof down",
};


// "How the design evolved": saved versions from Fusion 360's history, all
// from the same camera, ending on the final model. A version is
// { when, title, body, src, alt }.
export const gachamonVersions = [
  {
    when: "v1",
    title: "A kiosk",
    body: "A tall cream booth, 367 mm high, with small arched windows and the knob on the front.",
    src: earlierDraft,
    alt: "The first draft: a tall, narrow cream kiosk with a red roof, small arched windows, a Poké Ball knob on the front and a box-shaped capsule tray",
  },
  {
    when: "v2",
    title: "A coin slot",
    body: "A coin dropped into a wheel on the knob shaft and lifted a latch, freeing the knob for exactly one turn, then slid into a drawer at the back.",
    src: earlierCoin,
    alt: "Draft v2: a cream and red Pokémon Center with a ribbed roof, a domed porch and a big Poké Ball knob, with a small coin slot in the roof",
  },
  {
    when: "v3",
    title: "A Pokémon Center",
    body: "The chunky, cute Pokémon Center look, 274 mm tall, with a window all the way around to watch the rotor and a porch with the capsule dish.",
    src: earlierRedesign,
    alt: "The first redesign: a red Pokémon Center with an angular, flat-topped roof, a wrap-around window band, blue ground-floor windows and a domed porch",
  },
  {
    when: "Final",
    title: "Simpler, not smaller",
    body: "A rounded roof, and no sign or coin slot. A simplification pass took it from 148 parts to 79, with the doors fixed open.",
    src: model,
    alt: "The final model: the rounded red Pokémon Center with no sign and its doors fixed open",
  },
];

// "Decisions that shaped it", in groups, drawn by DecisionGroups. A decision
// is { title, problem, decision }, plus an optional `image`
// ({ src, alt, caption }).
export const gachamonDecisionGroups = [
  {
    // No title: the page has one group, so it shows no heading.
    title: "",
    decisions: [
      {
        title: "Free play, for now",
        problem:
          "My first draft took a coin. It dropped through a slot in the roof into a wheel on the knob shaft and lifted a latch that freed the knob for one turn. But I couldn't show that the latch would reliably block the knob without a coin, and the coin's exit didn't line up with its ramp.",
        decision:
          "I made the machine free play, so the redesign could focus on dropping exactly one capsule per turn. The coin parts stay in the model, hidden, for a later version.",
        image: {
          src: earlierCoinCloseup,
          alt: "See-through view of the draft's coin mechanism: the slot chute under the roof, an orange coin wheel on the knob shaft holding a coin, two red latches, a ramp and a coin drawer",
          caption:
            "The draft's coin mechanism, with the shell hidden: the slot chute, the coin wheel on the knob shaft, two latches, the ramp and the coin drawer.",
        },
      },
      {
        title: "Doors that never trap a capsule",
        problem:
          "I wanted the front doors to open for each capsule. Doors driven by the knob, with a latch the capsule pushed open, failed review twice. Doors that the knob opened and closed trapped capsules once the knob turned faster than about half a turn per second, which no tuning could fix.",
        decision:
          "Sliding doors with click stops and a gate linked to them passed review, but they added a whole train of parts. When I simplified the machine, I fixed the doors open instead. A dark doorway tunnel hides the mechanism, and the capsule rolls straight out into a dish at the door.",
      },
      {
        title: "A knob you can't break",
        problem:
          "Every part is printed plastic, including the drive pins. Forcing the knob against a jammed capsule could snap a part deep inside the machine.",
        decision:
          "A printed slip clutch in the knob is designed to give way at about 1 N·m, with a softer and a stiffer spare hub to tune it. The 24 drive pins became one replaceable pin ring, printed in white PETG.",
      },
    ],
  },
];

export const gachamonStack = [
  {
    stage: "Modeling",
    engine: "Fusion 360",
    notes: "Direct modeling, scripted by Claude through MCP",
  },
  {
    stage: "Design review",
    engine: "Claude agents",
    notes:
      "One builds; fresh reviewers check mechanics, printability and looks",
  },
  {
    stage: "Printing",
    engine: "Bambu Lab A1 + AMS lite",
    notes: "18 plates, about 111 h and 2.8 kg of filament (estimated)",
  },
  {
    stage: "Materials",
    engine: "PLA and PETG",
    notes:
      "PLA in six colors; PETG HF for the small mechanism parts; white PETG for the pin ring",
  },
  {
    stage: "Assembly",
    engine: "Mostly glue",
    notes:
      "79 parts, designed to snap together; printed by object, so I glued most of them",
  },
];

// "What's next": none. The project is finished, so the page ends on the
// technical stack.
export const gachamonFutureIdeas = [];
