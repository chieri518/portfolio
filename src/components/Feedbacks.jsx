import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { references } from "../constants/home";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";
import { SectionHeader, Carousel, CtaButton } from "./HomeSection";

const getInitials = (name) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

const FeedbackCard = ({
  index,
  reference,
  name,
  designation,
  company,
  image,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className={`bg-white p-8 rounded-3xl h-full flex flex-col ${styles.carouselCardHeight}`}
  >
    <p className="text-secondary font-black text-[48px] leading-none h-8">"</p>
    <p className="mt-1 text-black tracking-wider text-[18px]">{reference}</p>
    <div className="mt-auto pt-6 flex justify-between items-center gap-1">
      <div className="flex-1 flex flex-col">
        <p className="text-black font-medium text-[16px]">
          <span className="pink-text-gradient">@</span> {name}
        </p>
        <p className="mt-1 text-secondary text-[12px]">
          {designation} of {company}
        </p>
      </div>

      <div className="relative w-10 h-10 shrink-0">
        <div className="absolute inset-0 flex items-center justify-center rounded-full bg-primary text-white text-[13px] font-semibold">
          {getInitials(name)}
        </div>
        <img
          src={image}
          alt={`feedback-by-${name}`}
          className="absolute inset-0 w-10 h-10 rounded-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
      </div>
    </div>
  </motion.div>
);

const Feedbacks = () => (
  <>
    <SectionHeader kicker="What others say..." title="References" />
    <Carousel perRow={{ desktop: 3, tablet: 2, phone: 1 }}>
      {references.map((reference, index) => (
        <FeedbackCard key={reference.name} index={index} {...reference} />
      ))}
    </Carousel>
    <CtaButton
      href="https://www.linkedin.com/in/chieriabe/details/recommendations/"
      label="Read More"
    />
  </>
);

export default SectionWrapper(Feedbacks, undefined, { stacked: true });
