import { useState } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import {
  ProjectHero,
  Tldr,
  FlowBox,
  VArrow,
  HArrow,
  StackTable,
  Learnings,
  NextIdeas,
} from "../components/CaseStudy";
import {
  dailyPrintHero,
  dailyPrintTldr,
  dailyPrintSamples,
  dailyPrintDemo,
  dailyPrintFlow,
  dailyPrintDecisions,
  dailyPrintStack,
  dailyPrintLearnings,
  dailyPrintFutureIdeas,
} from "../constants/dailyprint";

// One large front page, with a row of thumbnails to switch between editions.
function SampleGallery() {
  const [selected, setSelected] = useState(0);
  const sample = dailyPrintSamples[selected];

  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">
      <figure className="w-full max-w-xs mx-auto lg:mx-0 lg:w-[40%] space-y-3">
        <a
          href={sample.image}
          target="_blank"
          rel="noopener noreferrer"
          className="block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-md"
        >
          <img
            src={sample.image}
            alt={`Front page of ${sample.name}`}
            className="w-full h-auto"
          />
        </a>
        <figcaption className="text-xs md:text-sm text-secondary text-center">
          Tap the page to open it full size.
        </figcaption>
      </figure>

      <div className="w-full lg:flex-1 space-y-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">
            {sample.reader}
          </p>
          <h3 className={`${styles.cardTitle} mt-1`}>{sample.name}</h3>
          <p className="text-secondary text-[16px] leading-[28px] mt-3">
            {sample.caption}
          </p>
        </div>

        <div className="grid grid-cols-5 gap-2 md:gap-3">
          {dailyPrintSamples.map((s, i) => (
            <button
              key={s.name}
              onClick={() => setSelected(i)}
              aria-label={`Show ${s.name}`}
              aria-pressed={i === selected}
              className={`overflow-hidden rounded-xl border bg-white transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                i === selected
                  ? "border-primary ring-2 ring-primary"
                  : "border-gray-200 opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={s.image}
                alt=""
                className="w-full aspect-[3/4] object-cover object-top"
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function DemoVideo() {
  if (!dailyPrintDemo) {
    return (
      <div className="max-w-2xl mx-auto text-center bg-gray-50 border border-dashed border-gray-300 rounded-2xl px-6 py-12">
        <p className="text-secondary text-[16px]">
          A demo video is on the way — from designing a paper to the printer box
          printing it.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl bg-gray-900 shadow-md">
      {dailyPrintDemo.embed ? (
        <div className="relative w-full" style={{ aspectRatio: "16 / 9" }}>
          <iframe
            src={dailyPrintDemo.embed}
            title="Daily Print demo"
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      ) : (
        <video
          src={dailyPrintDemo.src}
          poster={dailyPrintDemo.poster}
          controls
          playsInline
          preload="metadata"
          className="w-full h-auto"
        />
      )}
    </div>
  );
}

// ── "How it works" diagram (follows the Demo Day poster) ────────────────
// Desktop: a 5-column grid. Inputs on top, the edition workflow in a dashed
// box, and the after-print loop underneath, with arrows drawn between boxes.
// Phones: the same flow as one column. Arrows take the accent colour
// (text-primary) from the wrapper.

const workflowLabel = (
  <span className="bg-gray-50 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-secondary">
    Edition workflow
  </span>
);

function EditionFlow() {
  const f = dailyPrintFlow;
  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:grid grid-cols-5 gap-x-8 text-primary">
        <FlowBox {...f.inputs[0]} />
        <FlowBox {...f.inputs[1]} />
        <p className="col-span-3 self-center pl-6 text-secondary text-[15px] italic leading-[24px]">
          {f.note}
        </p>

        <VArrow className="col-start-1 h-14" />
        <VArrow className="col-start-2 h-14" />

        <div className="col-span-5 relative grid grid-cols-5 gap-x-8">
          <div
            aria-hidden="true"
            className="absolute -inset-x-4 -inset-y-5 rounded-2xl border-2 border-dashed border-gray-300 pointer-events-none"
          />
          <div className="absolute -top-5 inset-x-0 -translate-y-1/2 flex justify-center">
            {workflowLabel}
          </div>
          {f.steps.map((step, i) => (
            <div key={step.label} className="relative">
              <FlowBox {...step} />
              {i < f.steps.length - 1 && (
                <HArrow className="absolute left-full top-1/2 -translate-y-1/2" />
              )}
            </div>
          ))}
        </div>

        <VArrow dir="up" className="col-start-2 h-14" />
        <VArrow className="col-start-5 h-14" />

        <div className="col-start-2 relative">
          <FlowBox {...f.history} />
        </div>
        <div className="relative">
          <FlowBox {...f.paperPage} />
          <HArrow
            dir="left"
            className="absolute right-full top-1/2 -translate-y-1/2"
          />
        </div>
        <FlowBox {...f.printerBox} />
        <div className="relative">
          <FlowBox {...f.archive} />
          <HArrow
            dir="left"
            className="absolute right-full top-1/2 -translate-y-1/2"
          />
        </div>

        {/* The archive also serves the Paper page: a line under the row. */}
        <div className="col-start-3 col-span-3 relative h-6" aria-hidden="true">
          <span className="absolute inset-x-[calc((100%-4rem)/6)] top-0 h-full border-b-2 border-x-2 border-current rounded-b-md" />
          <svg
            width="10"
            height="8"
            viewBox="0 0 10 8"
            className="absolute top-0 -translate-y-full -translate-x-1/2 left-[calc((100%-4rem)/6)] fill-current"
          >
            <path d="M0 8h10L5 0z" />
          </svg>
        </div>
      </div>

      {/* Phones and tablets */}
      <div className="lg:hidden max-w-sm mx-auto text-primary">
        <div className="grid grid-cols-2 gap-3">
          {f.inputs.map((box) => (
            <FlowBox key={box.label} {...box} />
          ))}
        </div>
        <VArrow className="h-8" />
        <div className="rounded-2xl border-2 border-dashed border-gray-300 px-4 pt-3 pb-4">
          {/* Inside the box here, so it doesn't cover the arrow above. */}
          <div className="flex justify-center mb-3">{workflowLabel}</div>
          {f.steps.map((step, i) => (
            <div key={step.label}>
              {i > 0 && <VArrow className="h-6" />}
              <FlowBox {...step} />
            </div>
          ))}
        </div>
        <VArrow className="h-8" />
        <FlowBox {...f.archive} />
        <VArrow className="h-6" />
        <div className="grid grid-cols-2 gap-3">
          <FlowBox {...f.printerBox} />
          <FlowBox {...f.paperPage} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <span />
          <VArrow className="h-6" />
        </div>
        <FlowBox {...f.history} />
        <p className="mt-3 text-center text-[13px] text-secondary">
          ↻ feeds back into tomorrow’s{" "}
          <span className="font-semibold">Write</span> step
        </p>
        <p className="mt-6 text-center text-secondary text-[14px] italic leading-[22px]">
          {f.note}
        </p>
      </div>
    </>
  );
}

function DailyPrint() {
  return (
    <>
      <ProjectHero
        link="/dailyprint"
        eyebrow={dailyPrintHero.eyebrow}
        below={
          <>
            <div className="mt-12">
              <DemoVideo />
            </div>
            <Tldr items={dailyPrintTldr} />
          </>
        }
      >
        <p className="text-sm font-medium text-primary">
          {dailyPrintHero.role}
        </p>
        <p className={styles.bodyText}>{dailyPrintHero.blurb}</p>
        <div className="border-l-[3px] border-primary pl-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-1">
            Why I built it
          </p>
          <p className="text-secondary text-[16px] leading-[26px] italic">
            {dailyPrintHero.why}
          </p>
        </div>
      </ProjectHero>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.containerNarrow} space-y-8`}>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className={styles.subHeadText}>Same news, five papers</h2>
            <p className={`${styles.bodyText} mt-2`}>
              All five editions below were made on the same day. Each reader
              chose their own name, sections, layout, typeface, tone and
              location — and got a paper that reads like it was made for them.
            </p>
          </div>
          <SampleGallery />
        </div>
      </section>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className={styles.subHeadText}>How it works</h2>
            <p className={`${styles.bodyText} mt-2`}>
              From the reader&apos;s settings to a paper on the table, and back
              into tomorrow&apos;s edition.
            </p>
          </div>
          <EditionFlow />
          <p className="text-sm md:text-[15px] text-secondary text-center max-w-2xl mx-auto leading-[24px]">
            <span className="font-semibold text-primary">Every morning:</span>{" "}
            readers set a print time. Their next paper is scheduled, written 20
            minutes before that time, and picked up by the printer box at home.
          </p>
        </div>
      </section>

      <section className={styles.sectionY}>
        <div className={`${styles.container} space-y-10`}>
          <div className="text-center max-w-2xl mx-auto">
            <h2 className={styles.subHeadText}>Decisions that shaped it</h2>
            <p className={`${styles.bodyText} mt-2`}>
              Most of the work was in the details that make a paper feel edited.
              Here are the problems I ran into, and how I solved them.
            </p>
          </div>

          <div className="space-y-6">
            {dailyPrintDecisions.map((d, i) => (
              <div
                key={d.title}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className={`${styles.cardTitle} mt-1 mb-5`}>{d.title}</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-gray-500 mb-1">
                      The problem
                    </h4>
                    <p className="text-secondary text-[16px] leading-[28px]">
                      {d.problem}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold uppercase tracking-wide text-primary mb-1">
                      What I did
                    </h4>
                    <p className="text-secondary text-[16px] leading-[28px]">
                      {d.decision}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <StackTable
        rows={dailyPrintStack}
        headings={["Part", "Built with", "Notes"]}
        toggleClassName="text-primary"
      />

      <Learnings title="What this taught me" items={dailyPrintLearnings} />

      <NextIdeas ideas={dailyPrintFutureIdeas} />
    </>
  );
}

export default SectionWrapper(DailyPrint, undefined, { fullBleed: true });
