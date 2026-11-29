import { Fragment } from "react";
import { styles } from "../styles";
import { getProject } from "../constants/projects";

// Building blocks shared by the project case-study pages (BMO, Daily Print,
// NECX, Alumni). Each page passes its own data and accent color.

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

// Three short "at a glance" boxes under a hero. Items are { label, text }.
export function Tldr({ items }) {
  return (
    <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item.label}
          className="bg-gray-50 rounded-2xl border border-gray-100 p-5"
        >
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-2">
            {item.label}
          </p>
          <p className="text-secondary text-[15px] leading-[23px]">
            {item.text}
          </p>
        </div>
      ))}
    </div>
  );
}

// A row of steps joined by arrows. From `lg` up the steps share one row (they
// shrink to fit, so it never wraps); below that they stack with down arrows.
// Each arrow is drawn to touch both boxes, so the flow reads as one chain.
function Connector({ className }) {
  return (
    <span aria-hidden="true" className={`flex shrink-0 ${className}`}>
      {/* down arrow (stacked) */}
      <span className="flex lg:hidden flex-col items-center h-8">
        <span className="w-0.5 flex-1 bg-current" />
        <svg width="10" height="8" viewBox="0 0 10 8" className="fill-current">
          <path d="M0 0h10L5 8z" />
        </svg>
      </span>
      {/* right arrow (one row) */}
      <span className="hidden lg:flex items-center w-8">
        <span className="h-0.5 flex-1 bg-current" />
        <svg width="8" height="10" viewBox="0 0 8 10" className="fill-current">
          <path d="M0 0l8 5-8 5z" />
        </svg>
      </span>
    </span>
  );
}

export function Pipeline({ steps, arrowClassName }) {
  return (
    <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center">
      {steps.map((step, i) => (
        <Fragment key={step.label}>
          {i > 0 && <Connector className={arrowClassName} />}
          <div className="w-56 lg:w-auto lg:flex-1 lg:min-w-0 flex flex-col justify-center text-center bg-white rounded-2xl shadow-md border border-gray-100 px-4 lg:px-3 xl:px-4 py-4">
            <p className="font-bold text-gray-900 text-[15px] xl:text-[16px] leading-snug">
              {step.label}
            </p>
            <p className="text-secondary text-[12px] xl:text-[13px] mt-1">
              {step.sub}
            </p>
          </div>
        </Fragment>
      ))}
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
export function VArrow({ dir = "down", className = "" }) {
  const head = (
    <svg width="10" height="8" viewBox="0 0 10 8" className="fill-current">
      <path d={dir === "down" ? "M0 0h10L5 8z" : "M0 8h10L5 0z"} />
    </svg>
  );
  return (
    <span
      aria-hidden="true"
      className={`flex flex-col items-center ${className}`}
    >
      {dir === "up" && head}
      <span className="w-0.5 flex-1 bg-current" />
      {dir === "down" && head}
    </span>
  );
}

export function HArrow({ dir = "right", className = "" }) {
  const head = (
    <svg width="8" height="10" viewBox="0 0 8 10" className="fill-current">
      <path d={dir === "right" ? "M0 0l8 5-8 5z" : "M8 0L0 5l8 5z"} />
    </svg>
  );
  return (
    <span aria-hidden="true" className={`flex items-center w-8 ${className}`}>
      {dir === "left" && head}
      <span className="h-0.5 flex-1 bg-current" />
      {dir === "right" && head}
    </span>
  );
}

// "Decisions that shaped it": one card per decision, numbered, with the
// problem on the left and what I did on the right. Items are
// { title, problem, decision }.
export function DecisionCards({ items }) {
  return (
    <div className="space-y-6">
      {items.map((d, i) => (
        <div
          key={d.title}
          className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-10"
        >
          <div className="mb-6 pb-5 border-b border-gray-100">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              {String(i + 1).padStart(2, "0")}
            </p>
            <h3 className={`${styles.cardTitle} mt-1`}>{d.title}</h3>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
                The problem
              </h4>
              <p className={styles.bodyText}>{d.problem}</p>
            </div>
            <div className="lg:border-l lg:border-gray-100 lg:pl-10">
              <h4 className="text-sm font-semibold uppercase tracking-wide text-primary mb-1">
                What I did
              </h4>
              <p className={styles.bodyText}>{d.decision}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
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

// The closing section: "What's next" (up to three short ideas), then the
// collapsed technical stack if `stack` is given ({ rows, headings,
// toggleClassName }). Extra content (like a footnote) goes in children.
export function NextIdeas({ ideas, stack, children }) {
  return (
    <section className={styles.sectionY}>
      <div className={`${styles.containerNarrow} space-y-8`}>
        <h2 className={`${styles.subHeadText} text-center`}>What’s next</h2>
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
        {stack && <StackDetails {...stack} />}
        {children}
      </div>
    </section>
  );
}
