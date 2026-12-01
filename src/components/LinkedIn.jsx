import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { linkedinhighlight } from "../constants/home";
import { fadeIn } from "../utils/motion";
import { SectionHeader, Carousel, CtaButton } from "./HomeSection";

// The embed is carouselCardHeight (356px) less the card's padding; the post
// scrolls inside it.
const LinkedInCard = ({ index, embed = "" }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.5, 0.75)}
    className={`bg-white p-5 rounded-2xl h-full ${styles.carouselCardHeight}`}
  >
    <div
      className="w-full h-[316px] overflow-hidden rounded-xl"
      dangerouslySetInnerHTML={{ __html: embed }}
    />
  </motion.div>
);

const LinkedIn = () => (
  <>
    <SectionHeader kicker="Reflections & Milestones" title="LinkedIn Highlights" />
    <Carousel perRow={{ desktop: 2, tablet: 1, phone: 1 }}>
      {linkedinhighlight.map((highlight, index) => (
        <LinkedInCard key={index} index={index} {...highlight} />
      ))}
    </Carousel>
    <CtaButton
      href="https://www.linkedin.com/in/chieriabe/"
      label="Let's Connect on LinkedIn!"
    />
  </>
);

export default SectionWrapper(LinkedIn, undefined, {
  stacked: true,
  panel: "bg-tertiary rounded-[20px]",
});
