import { styles } from "../styles";
import { getProject } from "../constants/projects";

// Building blocks shared by the project pages (BMO, Daily Print, Rover
// Engineer and the others). Each page passes its own data and accent color.

// The opening band of every project page. The title, one-line summary and
// cover photo come from the project's card in constants/projects.js, so the
// card and the page always match. The page's own intro goes in `children`
// (under the summary); `below` is for anything that follows in the same band,
// like a demo video or a list of sections.
export function ProjectHero({ link, eyebrow, children, below }) {
  const project = getProject(link);
  return (
    <section className={`relative w-full ${styles.introY}`}>
      <div className={styles.container}>
        {eyebrow && (
          <p className={`${styles.sectionSubText} text-balance mb-6`}>
            {eyebrow}
          </p>
        )}
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 min-w-0 space-y-5">
            <h1 className={`${styles.sectionHeadText} leading-tight`}>
              {project.name}
            </h1>
            <p className="text-xl md:text-2xl font-medium text-secondary leading-snug text-balance">
              {project.description}
            </p>
            {children}
          </div>
          <div className="flex-1 w-full max-w-md">
            <img
              src={project.image}
              alt={project.name}
              className="w-full h-auto rounded-2xl shadow-md"
            />
          </div>
        </div>
        {below}
      </div>
    </section>
  );
}

// "Why I built it" as a short centered statement under the hero. Kept to a
// reading width so it balances the two-column header above it.
export function WhyStatement({ text }) {
  return (
    <div className="mt-14 max-w-3xl mx-auto text-center">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
        Why I built it
      </p>
      <p className="mt-3 text-lg md:text-xl text-gray-900 leading-relaxed">
        {text}
      </p>
    </div>
  );
}

// The buttons under a project's summary. Links are { label, href, primary }:
// the primary one is filled, the rest are outlined.
export function LinkButtons({ links }) {
  return (
    <div className="flex flex-wrap gap-3">
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-block text-sm md:text-base px-6 py-2 rounded-full transition-colors ${
            link.primary
              ? "bg-primary text-white hover:bg-secondary"
              : "bg-white text-primary border border-primary hover:bg-tertiary"
          }`}
        >
          {link.label} →
        </a>
      ))}
    </div>
  );
}

// The project's demo video, full width under the "why" statement. `demo` is
// { src, poster, title, youtube }; the YouTube link shows under the video
// when there is one.
export function DemoVideo({ demo }) {
  return (
    <figure className="max-w-4xl mx-auto space-y-3">
      <div className="overflow-hidden rounded-2xl bg-gray-900 shadow-md">
        <video
          src={demo.src}
          poster={demo.poster}
          title={demo.title}
          controls
          playsInline
          preload="metadata"
          className="w-full h-auto"
        />
      </div>
      {demo.youtube && (
        <figcaption className="text-xs md:text-sm text-secondary text-center">
          <a
            href={demo.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2"
          >
            Watch it on YouTube
          </a>
        </figcaption>
      )}
    </figure>
  );
}

// The centred title and short intro at the top of each section of a
// project page.
export function SectionIntro({ title, children }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <h2 className={styles.subHeadText}>{title}</h2>
      {children && <p className={`${styles.bodyText} mt-2`}>{children}</p>}
    </div>
  );
}

// ── Diagram pieces (Daily Print and BMO "How it works") ─────────────────
// A box is { label, via, sub }: a name, the tool behind it (italic), and
// a short note.
export function FlowBox({ label, via, sub }) {
  return (
    <div className="h-full flex flex-col justify-center text-center bg-white rounded-2xl shadow-md border border-gray-100 px-3 py-3">
      <p className="font-bold text-gray-900 text-[15px] leading-snug">
        {label}
      </p>
      {via && (
        <p className="text-secondary text-[12px] xl:text-[13px] italic mt-0.5">
          {via}
        </p>
      )}
      <p className="text-gray-900 text-[12px] xl:text-[13px]">{sub}</p>
    </div>
  );
}

// Arrows for the diagrams. They take the surrounding text colour, so the
// page sets its accent on a wrapper. "dir" is where the head points.
const heads = {
  down: "M0 0h10L5 8z",
  up: "M0 8h10L5 0z",
  right: "M0 0l8 5-8 5z",
  left: "M8 0L0 5l8 5z",
};

export function ArrowHead({ dir, className = "" }) {
  const vertical = dir === "up" || dir === "down";
  return (
    <svg
      aria-hidden="true"
      width={vertical ? 10 : 8}
      height={vertical ? 8 : 10}
      viewBox={vertical ? "0 0 10 8" : "0 0 8 10"}
      className={`fill-current ${className}`}
    >
      <path d={heads[dir]} />
    </svg>
  );
}

export function VArrow({ dir = "down", className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`flex flex-col items-center ${className}`}
    >
      {dir === "up" && <ArrowHead dir="up" />}
      <span className="w-0.5 flex-1 bg-current" />
      {dir === "down" && <ArrowHead dir="down" />}
    </span>
  );
}

export function HArrow({ dir = "right", className = "" }) {
  return (
    <span aria-hidden="true" className={`flex items-center w-8 ${className}`}>
      {dir === "left" && <ArrowHead dir="left" />}
      <span className="h-0.5 flex-1 bg-current" />
      {dir === "right" && <ArrowHead dir="right" />}
    </span>
  );
}

// A screenshot that opens full size in a new tab. `label` is an optional
// chip over the top-left corner ("Before", "After").
export function Screenshot({ src, alt, caption, label }) {
  return (
    <figure className="space-y-3">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className="relative block overflow-hidden rounded-2xl border border-gray-200 bg-gray-900 shadow-md"
      >
        <img src={src} alt={alt} loading="lazy" className="w-full h-auto" />
        {label && (
          <span
            className={`absolute top-3 left-3 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
              label === "After"
                ? "bg-primary text-white"
                : "bg-white/90 text-gray-700"
            }`}
          >
            {label}
          </span>
        )}
      </a>
      {caption && (
        <figcaption className="text-xs md:text-sm text-secondary text-center">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

// One decision inside a stage: the problem, the decision, and an optional
// before/after pair or a single screenshot.
function StageDecision({ number, item }) {
  return (
    <article className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">
      <div className="flex items-baseline gap-3 mb-5">
        <span className="text-xs font-bold tracking-[0.2em] text-primary">
          {String(number).padStart(2, "0")}
        </span>
        <h4 className={styles.cardTitle}>{item.title}</h4>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-10">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
            The problem
          </p>
          <p className={styles.bodyText}>{item.problem}</p>
        </div>
        <div className="lg:border-l lg:border-gray-100 lg:pl-10">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary mb-1">
            The decision
          </p>
          <p className={styles.bodyText}>{item.decision}</p>
        </div>
      </div>

      {item.compare && (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-5">
          <Screenshot {...item.compare.before} label="Before" />
          <Screenshot {...item.compare.after} label="After" />
        </div>
      )}
      {item.image && (
        <div className="mt-8 max-w-3xl mx-auto">
          <Screenshot {...item.image} />
        </div>
      )}
    </article>
  );
}

// Decisions in groups (Daily Print): a heading over each group's blocks.
// Groups are { title, decisions }; decisions are numbered across all groups.
// A group with no title (Gachamon's single group) shows no heading.
export function DecisionGroups({ groups }) {
  let count = 0;
  return (
    <div className="space-y-14">
      {groups.map((group, i) => (
        <div key={group.title || i}>
          {group.title && (
            <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              {group.title}
            </h3>
          )}
          <div className="space-y-6">
            {group.decisions.map((item) => {
              count += 1;
              return (
                <StageDecision key={item.title} number={count} item={item} />
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

// "How my decisions evolved" (Rover Engineer): the stages as a
// vertical timeline: a numbered dot and a line on the left
// from `md` up, each stage's decisions underneath it. Decisions are numbered
// across the whole page.
export function DesignTimeline({ stages }) {
  let count = 0;
  return (
    <ol className="space-y-16">
      {stages.map((stage, i) => {
        const last = i === stages.length - 1;
        return (
          <li key={stage.title} className="relative md:pl-16">
            {!last && (
              <span
                aria-hidden="true"
                className="hidden md:block absolute left-[19px] top-12 -bottom-16 w-0.5 bg-primary/20"
              />
            )}
            <span
              aria-hidden="true"
              className="hidden md:flex absolute left-0 top-0 w-10 h-10 rounded-full bg-primary text-white font-bold items-center justify-center"
            >
              {i + 1}
            </span>

            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                {stage.when}
              </p>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mt-1">
                {stage.title}
              </h3>
              <p className={`${styles.bodyText} mt-3`}>{stage.summary}</p>
            </div>

            {stage.image && (
              <div className="mt-8 max-w-3xl">
                <Screenshot {...stage.image} />
              </div>
            )}

            <div className="mt-8 space-y-6">
              {stage.decisions.map((item) => {
                count += 1;
                return (
                  <StageDecision key={item.title} number={count} item={item} />
                );
              })}
            </div>
          </li>
        );
      })}
    </ol>
  );
}

// A collapsible "Technical stack" table. Rows are { stage, engine, notes }.
// It sits collapsed at the end of the page, under "What's next".
export function StackDetails({ rows, headings, toggleClassName }) {
  return (
    <details className="group bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">
      <summary className="cursor-pointer list-none flex items-center justify-between">
        <span className="text-xl md:text-2xl font-semibold text-gray-900">
          Technical stack
        </span>
        <span
          className={`${toggleClassName} text-2xl group-open:rotate-45 transition-transform`}
        >
          +
        </span>
      </summary>

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-gray-200">
              {headings.map((heading, i) => (
                <th
                  key={heading}
                  className={`py-2 text-sm font-semibold text-gray-900 ${
                    i < headings.length - 1 ? "pr-4" : ""
                  }`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.stage} className="border-b border-gray-100">
                <td className="py-3 pr-4 text-secondary text-[15px] font-medium">
                  {row.stage}
                </td>
                <td className="py-3 pr-4 text-secondary text-[15px]">
                  {row.engine}
                </td>
                <td className="py-3 text-secondary text-[15px]">{row.notes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

// Three "what I learned" cards. Items are { title, body }.
// "build" sits on a gray band with white cards (BMO, Daily Print);
// "experience" sits on the page background with gray cards (NECX, Alumni).
const learningsLooks = {
  build: {
    section: "bg-gray-50",
    grid: "gap-6",
    card: "bg-white",
    title: `${styles.cardTitle} mb-3`,
  },
  experience: {
    section: "bg-ground",
    grid: "gap-8",
    card: "bg-gray-50",
    title: "text-xl font-semibold text-gray-900 mb-3",
  },
};

export function Learnings({ title, items, look = "build" }) {
  const l = learningsLooks[look];
  return (
    <section className={`${styles.sectionY} ${l.section}`}>
      <div className={styles.container}>
        <h2 className={`${styles.subHeadText} text-center mb-10`}>{title}</h2>
        <div className={`grid grid-cols-1 md:grid-cols-3 ${l.grid}`}>
          {items.map((item) => (
            <div
              key={item.title}
              className={`${l.card} rounded-2xl shadow-md border border-gray-100 p-6`}
            >
              <h3 className={l.title}>{item.title}</h3>
              <p className="text-secondary text-[15px] leading-[24px]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// The closing section: "What’s next" (up to three short ideas; none hides it), then the
// collapsed technical stack if `stack` is given ({ rows, headings,
// toggleClassName }). Extra content (like a footnote) goes in children.
export function NextIdeas({ ideas, stack, children }) {
  return (
    <section className={styles.sectionY}>
      <div className={`${styles.containerNarrow} space-y-8`}>
        {ideas.length > 0 && (
          <>
            <h2 className={`${styles.subHeadText} text-center`}>
              What’s next
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {ideas.map((idea) => (
                <li
                  key={idea}
                  className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 text-secondary text-[15px] leading-[24px]"
                >
                  {idea}
                </li>
              ))}
            </ul>
          </>
        )}
        {stack && <StackDetails {...stack} />}
        {children}
      </div>
    </section>
  );
}
