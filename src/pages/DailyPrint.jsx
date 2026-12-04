import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import {
  ProjectHero,
  WhyStatement,
  DemoVideo,
  SectionIntro,
  DecisionGroups,
  Screenshot,
  FlowBox,
  VArrow,
  HArrow,
  NextIdeas,
} from "../components/CaseStudy";
import {
  dailyPrintHero,
  dailyPrintDemo,
  dailyPrintFlow,
  dailyPrintDecisionGroups,
  dailyPrintDemoDay,
  dailyPrintStack,
  dailyPrintFutureIdeas,
} from "../constants/dailyprint";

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

// Demo Day: the booth photo beside who I pitched to and how I got ready.
function DemoDay() {
  const d = dailyPrintDemoDay;
  return (
    <div className="flex flex-col lg:flex-row gap-10 items-start">
      <div className="w-full max-w-md mx-auto lg:mx-0 lg:w-[42%] lg:max-w-none">
        <Screenshot {...d.image} />
      </div>
      <div className="w-full lg:flex-1 space-y-8">
        <div>
          <h3 className={styles.cardTitle}>The pitch</h3>
          <p className={`${styles.bodyText} mt-2`}>{d.pitch}</p>
        </div>
        <div>
          <h3 className={styles.cardTitle}>How I got ready</h3>
          <ul className="mt-4 space-y-4">
            {d.prep.map((item) => (
              <li
                key={item.title}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-5"
              >
                <p className="font-semibold text-gray-900">{item.title}</p>
                <p className="text-secondary text-[15px] leading-[24px] mt-1">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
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
            <WhyStatement text={dailyPrintHero.why} />
            <div className="mt-12">
              <DemoVideo demo={dailyPrintDemo} />
            </div>
          </>
        }
      />

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="How it works">
            From the reader&apos;s settings to a paper on the table, and back
            into tomorrow&apos;s edition.
          </SectionIntro>
          <EditionFlow />
          <p className="text-sm md:text-[15px] text-secondary text-center max-w-2xl mx-auto leading-[24px]">
            <span className="font-semibold text-primary">Every morning:</span>{" "}
            readers set a print time. Their next paper is scheduled, written 20
            minutes before that time, and picked up by the printer box at home.
          </p>
        </div>
      </section>

      <section className={styles.sectionY}>
        <div className={`${styles.container} space-y-12`}>
          <SectionIntro title="Decisions that shaped it">
            Most of the work was deciding what a paper made for one reader
            should be, and changing my mind when my own editions showed me I was
            wrong. Here are the decisions that mattered most: what the reader
            sees, how I keep the AI in check, and how it runs and what it
            costs.
          </SectionIntro>
          <DecisionGroups groups={dailyPrintDecisionGroups} />
        </div>
      </section>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-10`}>
          <SectionIntro title="Demo Day">{dailyPrintDemoDay.intro}</SectionIntro>
          <DemoDay />
        </div>
      </section>

      <NextIdeas
        ideas={dailyPrintFutureIdeas}
        stack={{
          rows: dailyPrintStack,
          headings: ["Part", "Built with", "Notes"],
          toggleClassName: "text-primary",
        }}
      />
    </>
  );
}

export default SectionWrapper(DailyPrint, undefined, { fullBleed: true });
