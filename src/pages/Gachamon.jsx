import { Fragment, useEffect, useState } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import {
  ProjectHero,
  WhyStatement,
  LinkButtons,
  SectionIntro,
  FlowBox,
  HArrow,
  VArrow,
  DecisionGroups,
  NextIdeas,
} from "../components/CaseStudy";
import {
  gachamonHero,
  gachamonWhy,
  gachamonLinks,
  gachamonMechanism,
  gachamonFlow,
  gachamonCloseups,
  gachamonModel,
  gachamonExploded,
  gachamonVersions,
  gachamonDecisionGroups,
  gachamonStack,
  gachamonFutureIdeas,
} from "../constants/gachamon";

// The mechanism animation, playing on a silent loop like a GIF. For readers
// who ask for reduced motion it holds still and shows play controls.
function MechanismLoop() {
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(query.matches);
    const onChange = (e) => setReduceMotion(e.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const { src, poster, alt, caption } = gachamonMechanism;
  return (
    <figure className="max-w-2xl mx-auto space-y-3">
      <div className="overflow-hidden rounded-2xl bg-white border border-gray-100 shadow-md">
        <video
          key={reduceMotion ? "still" : "loop"}
          src={src}
          poster={poster}
          aria-label={alt}
          autoPlay={!reduceMotion}
          controls={reduceMotion}
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-auto"
        />
      </div>
      <figcaption className="text-xs md:text-sm text-secondary text-center">
        {caption}
      </figcaption>
    </figure>
  );
}

// One image on a white card, kept whole inside a fixed shape (`aspect`) so
// images of different shapes sit side by side at the same height. `fill`
// runs an image with no white border of its own edge to edge instead.
function FramedImage({ src, alt, caption, aspect = "aspect-[4/5]", fill }) {
  return (
    <figure className="space-y-3">
      <a
        href={src}
        target="_blank"
        rel="noopener noreferrer"
        className={`block overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-md ${
          fill ? "" : "p-4"
        }`}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={`w-full ${aspect} ${fill ? "object-cover" : "object-contain"}`}
        />
      </a>
      <figcaption className="text-xs md:text-sm text-secondary text-center">
        {caption}
      </figcaption>
    </figure>
  );
}

// "How the design evolved": saved versions side by side, oldest first, the
// last one (the final design) marked in the accent color.
function Versions() {
  const last = gachamonVersions.length - 1;
  return (
    <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {gachamonVersions.map((v, i) => (
        <li
          key={v.when}
          className={`bg-white rounded-2xl shadow-md border overflow-hidden flex flex-col ${
            i === last ? "border-primary/40" : "border-gray-100"
          }`}
        >
          <a href={v.src} target="_blank" rel="noopener noreferrer">
            <img
              src={v.src}
              alt={v.alt}
              loading="lazy"
              className="w-full aspect-[25/27] object-contain p-4"
            />
          </a>
          <div className="px-5 pb-5 flex flex-col gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-primary">
              {v.when}
            </p>
            <h3 className="font-bold text-gray-900 text-[17px]">{v.title}</h3>
            <p className="text-secondary text-[15px] leading-[24px]">{v.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

// "How it works": the steps of one turn in a row from `md` up, stacked with
// down arrows below that.
function Flow() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-stretch text-primary">
      {gachamonFlow.map((step, i) => (
        <Fragment key={step.label}>
          {i > 0 && (
            <>
              <HArrow className="hidden md:flex mx-2" />
              <VArrow className="md:hidden h-8 my-1" />
            </>
          )}
          <div className="flex-1">
            <FlowBox {...step} />
          </div>
        </Fragment>
      ))}
    </div>
  );
}

function Gachamon() {
  return (
    <>
      <ProjectHero
        link="/gachamon"
        eyebrow={gachamonHero.eyebrow}
        below={<WhyStatement text={gachamonWhy} />}
      >
        <LinkButtons links={gachamonLinks} />
      </ProjectHero>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="How it works">
            One turn of the knob drops exactly one capsule.
          </SectionIntro>
          <MechanismLoop />
          <Flow />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto pt-4">
            {gachamonCloseups.map((shot) => (
              <FramedImage key={shot.src} {...shot} aspect="aspect-[4/3]" />
            ))}
          </div>
        </div>
      </section>

      <section className={styles.sectionY}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="How it goes together">
            79 printed parts in five assemblies, with no screws, magnets or
            metal.
          </SectionIntro>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <FramedImage {...gachamonModel} />
            <FramedImage {...gachamonExploded} />
          </div>
        </div>
      </section>

      <section className={`bg-gray-50 ${styles.sectionY}`}>
        <div className={`${styles.container} space-y-8`}>
          <SectionIntro title="How the design evolved">
            Saved versions from the Fusion 360 history, three days from the
            first draft to the final design.
          </SectionIntro>
          <Versions />
        </div>
        <div className={`${styles.container} space-y-8 mt-16`}>
          <SectionIntro title="Decisions that shaped it">
            The mechanism decisions that mattered most, from the first draft
            to the final design.
          </SectionIntro>
          <DecisionGroups groups={gachamonDecisionGroups} />
        </div>
      </section>

      <NextIdeas
        ideas={gachamonFutureIdeas}
        stack={{
          rows: gachamonStack,
          headings: ["Stage", "Tool", "Notes"],
          toggleClassName: "text-primary",
        }}
      >
        <p className="text-xs md:text-sm text-secondary text-center max-w-2xl mx-auto pt-4">
          Pokémon is a trademark of Nintendo, Creatures and GAME FREAK. This is
          a non-commercial fan project for personal and educational use.
        </p>
      </NextIdeas>
    </>
  );
}

export default SectionWrapper(Gachamon, undefined, { fullBleed: true });
