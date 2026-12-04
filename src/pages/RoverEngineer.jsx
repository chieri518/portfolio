import { useState } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import {
  ProjectHero,
  WhyStatement,
  LinkButtons,
  DemoVideo,
  SectionIntro,
  ArrowHead,
  VArrow,
  HArrow,
  NextIdeas,
  Screenshot,
  DesignTimeline,
} from "../components/CaseStudy";
import {
  roverHero,
  roverAward,
  roverLinks,
  roverDemo,
  roverWhy,
  roverPipeline,
  roverLoop,
  roverTradeoffs,
  roverDesignDesk,
  roverStages,
  roverWorlds,
  roverNasaData,
  roverMyWork,
  roverTeammateWork,
  roverStack,
  roverFutureIdeas,
} from "../constants/rover";

// The result at the local event, under the buttons in the header: a short
// note on what Space Apps is, the placing (highlighted in the text), and a
// preview of my certificate.
function AwardBadge() {
  return (
    <div className="rounded-2xl bg-tertiary border border-primary/20 px-5 py-4 max-w-xl">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
        {roverAward.label}
      </p>
      <p className="mt-2 text-secondary text-[15px] leading-relaxed">
        {roverAward.about}
      </p>
      <p className="mt-2 text-secondary text-[15px] leading-relaxed">
        We won{" "}
        <strong className="font-bold text-primary">{roverAward.place}</strong>{" "}
        {roverAward.result}
      </p>
      <a
        href={roverAward.certificate.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group mt-4 flex items-center gap-4 border-t border-primary/20 pt-4"
      >
        <img
          src={roverAward.certificate.src}
          alt={roverAward.certificate.alt}
          loading="lazy"
          className="w-28 shrink-0 rounded-md shadow-sm transition-transform group-hover:scale-105"
        />
        <span className="text-[14px] text-secondary leading-snug">
          <span className="block font-semibold text-gray-900">
            {roverAward.certificate.caption}
          </span>
          <span className="text-primary">Tap to open it full size →</span>
        </span>
      </a>
    </div>
  );
}

// "How a mission plays": the four steps of a mission, with a return path
// from the debrief back to the design desk, since every mission, passed or
// failed, ends there. A row with the path underneath from `lg` up; a column
// with the path down its right side below that.
function LoopStep({ step }) {
  return (
    <div className="w-56 h-20 lg:w-auto lg:h-auto lg:flex-1 lg:min-w-0 flex flex-col justify-center text-center bg-white rounded-2xl shadow-md border border-gray-100 px-4 py-4">
      <p className="font-bold text-gray-900 text-[15px] xl:text-[16px] leading-snug">
        {step.label}
      </p>
      <p className="text-secondary text-[12px] xl:text-[13px] mt-1">
        {step.sub}
      </p>
    </div>
  );
}

function LoopLabel() {
  return (
    <div className="rounded-2xl bg-white border border-primary/30 px-4 py-2 text-center">
      <p className="font-semibold text-gray-900 text-[14px]">
        ↻ {roverLoop.label}
      </p>
      <p className="text-secondary text-[12px] xl:text-[13px] lg:whitespace-nowrap">
        {roverLoop.outcomes.join(" · ")}
      </p>
    </div>
  );
}

function MissionLoop() {
  // Centre of the first and last box in the row: four equal boxes with three
  // 2rem arrows between them.
  const inset = "calc((100% - 6rem) / 8)";
  return (
    <div className="text-primary">
      {/* Phones and tablets: a column, with the path back up its right side */}
      <div className="lg:hidden flex flex-col items-center gap-5">
        <div className="relative flex flex-col items-center">
          {roverPipeline.map((step, i) => (
            <div key={step.label} className="flex flex-col items-center">
              {i > 0 && (
                <VArrow className="h-8" />
              )}
              <LoopStep step={step} />
            </div>
          ))}
          <span
            aria-hidden="true"
            className="absolute left-full top-10 bottom-10 w-8 border-2 border-l-0 border-current rounded-r-xl"
          />
          <ArrowHead dir="left" className="absolute left-full top-10 -mt-[5px]" />
        </div>
        <LoopLabel />
      </div>

      {/* Desktop: one row, with the path back underneath */}
      <div className="hidden lg:block pb-10">
        <div className="flex items-stretch">
          {roverPipeline.map((step, i) => (
            <div key={step.label} className="contents">
              {i > 0 && (
                <HArrow className="shrink-0" />
              )}
              <LoopStep step={step} />
            </div>
          ))}
        </div>
        <div
          className="relative h-12"
          style={{ marginLeft: inset, marginRight: inset }}
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 border-2 border-t-0 border-current rounded-b-xl"
          />
          <ArrowHead dir="up" className="absolute top-0 -left-1" />
          <div className="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2">
            <LoopLabel />
          </div>
        </div>
      </div>
    </div>
  );
}

// One large screenshot, with tabs to switch between the three worlds.
function WorldGallery() {
  const [selected, setSelected] = useState(0);
  const world = roverWorlds[selected];

  return (
    <div className="space-y-6">
      <div
        role="tablist"
        aria-label="Worlds"
        className="flex justify-center gap-2 md:gap-3"
      >
        {roverWorlds.map((w, i) => (
          <button
            key={w.name}
            role="tab"
            aria-selected={i === selected}
            onClick={() => setSelected(i)}
            className={`px-4 md:px-6 py-2 rounded-full text-sm md:text-base font-medium transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
              i === selected
                ? "bg-primary text-white"
                : "bg-white text-secondary border border-gray-200 hover:border-primary"
            }`}
          >
            <span className="opacity-70 mr-1">{i + 1}.</span>
            {w.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8 items-start">
        <figure className="lg:col-span-3 overflow-hidden rounded-2xl border border-gray-200 bg-gray-900 shadow-md">
          <img src={world.image} alt={world.alt} className="w-full h-auto" />
        </figure>

        <div className="lg:col-span-2 space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-primary">
              The new constraint
            </p>
            <h3 className={`${styles.cardTitle} mt-1`}>{world.lesson}</h3>
          </div>
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-[15px]">
            <dt className="font-semibold text-gray-900">Site</dt>
            <dd className="text-secondary">{world.site}</dd>
            <dt className="font-semibold text-gray-900">Play time</dt>
            <dd className="text-secondary">{world.time}</dd>
          </dl>
          <p className="text-secondary text-[16px] leading-[28px]">
            {world.caption}
          </p>
        </div>
      </div>
    </div>
  );
}

function RoverEngineer() {
  return (
    <>
      <ProjectHero
        link="/rover-engineer"
        eyebrow={roverHero.eyebrow}
        below={
          <>
            <WhyStatement text={roverWhy} />
            <div className="mt-12">
              <DemoVideo demo={roverDemo} />
            </div>
          </>
        }
      >
        <LinkButtons links={roverLinks} />
        <AwardBadge />
      </ProjectHero>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="How a mission plays">
            Every mission runs from the design desk to a debrief, then back
            to the desk. A failed mission is redesigned and tried again. To
            move on to the next world, it has to earn back what the rover and
            its launch cost.
          </SectionIntro>
          <MissionLoop />

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-center pt-4">
            <div className="lg:col-span-3">
              <Screenshot
                src={roverDesignDesk}
                alt="The rover design desk: part thumbnails on the left, the 3D rover in the middle, and a specification panel with budget, ticket tier, mass, size, speed and battery on the right"
                caption="The design desk. Tap to open it full size."
              />
            </div>
            <div className="lg:col-span-2 space-y-4">
              <h3 className={styles.cardTitle}>Every part is a trade-off</h3>
              {roverTradeoffs.map((t) => (
                <div key={t.title}>
                  <p className="font-semibold text-gray-900 text-[16px]">
                    {t.title}
                  </p>
                  <p className="text-secondary text-[15px] leading-[24px]">
                    {t.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sectionY}>
        <div className={`${styles.container} space-y-12`}>
          <SectionIntro title="How the design evolved">
            Most of the work wasn’t adding features. It was deciding what the
            game should be, playing it, and changing our minds. Here is how it
            went, stage by stage, with the reason behind each change.
          </SectionIntro>
          <DesignTimeline stages={roverStages} />
        </div>
      </section>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="Three worlds, three lessons">
            The same rover design desk, three very different places to drive.
            Each world adds one new engineering constraint.
          </SectionIntro>
          <WorldGallery />
        </div>
      </section>

      <section className={styles.sectionY}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="Built on real NASA data">
            The ground you drive on, the shadows you hide in and the solar
            flares you shelter from all come from NASA missions. Money values
            are game values, and the game says so.
          </SectionIntro>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {roverNasaData.map((d) => (
              <div
                key={d.title}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-5"
              >
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary mb-2">
                  {d.title}
                </p>
                <p className="text-secondary text-[15px] leading-[24px]">
                  {d.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="How we split the work">
            Alvin and I designed the game together and split the work evenly.
          </SectionIntro>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            <div className="md:col-span-3 bg-white rounded-2xl shadow-md border border-gray-100 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                What I built · the field
              </p>
              <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-primary">
                {roverMyWork.map((item) => (
                  <li
                    key={item}
                    className="text-secondary text-[15px] md:text-[16px] leading-[26px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-2 bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500">
                What Alvin built · the desk
              </p>
              <ul className="mt-4 space-y-3 list-disc pl-5 marker:text-gray-400">
                {roverTeammateWork.map((item) => (
                  <li
                    key={item}
                    className="text-secondary text-[15px] md:text-[16px] leading-[26px]"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <NextIdeas
        ideas={roverFutureIdeas}
        stack={{
          rows: roverStack,
          headings: ["Part", "Built with", "Notes"],
          toggleClassName: "text-primary",
        }}
      />
    </>
  );
}

export default SectionWrapper(RoverEngineer, undefined, { fullBleed: true });
