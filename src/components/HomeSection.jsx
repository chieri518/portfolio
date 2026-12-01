import { motion } from "framer-motion";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";

import { styles } from "../styles";
import { textVariant } from "../utils/motion";

// Pieces shared by the home sections (see the home tokens in styles.js), so
// each one is the same shape and the same height on a desktop screen.

// The kicker and title at the top of each home section.
export function SectionHeader({ kicker, title }) {
  return (
    <motion.div variants={textVariant()}>
      <p className={styles.sectionSubText}>{kicker}</p>
      <h2 className={styles.sectionHeadText}>{title}</h2>
    </motion.div>
  );
}

// The button centred under a carousel, clear of its dots.
export function CtaButton({ href, label }) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="block w-fit mx-auto mt-12 bg-primary text-white px-6 py-2 font-medium rounded-md"
    >
      {label}
    </motion.a>
  );
}

// The carousel's arrows sit in the side padding, beside the cards. Phones
// have too little padding for them, so they swipe and use the dots.
function Arrow({ dir, onClick }) {
  const Icon = dir === "prev" ? AiOutlineArrowLeft : AiOutlineArrowRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous" : "Next"}
      className={`hidden sm:flex absolute top-1/2 -translate-y-1/2 z-10 ${
        dir === "prev" ? "-left-10" : "-right-10"
      } w-9 h-9 items-center justify-center rounded-full bg-white text-primary shadow-md transition hover:bg-primary hover:text-white`}
    >
      <Icon />
    </button>
  );
}

// A row of cards that slides. `perRow` is { desktop, tablet, phone }, and
// the breakpoints are the site's own (lg and sm). Cards sit homeCardGap
// apart, the row lines up with the header's edges, and every card is as
// tall as the tallest.
export function Carousel({ perRow, children }) {
  const settings = {
    accessibility: true,
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: perRow.desktop,
    slidesToScroll: 1,
    prevArrow: <Arrow dir="prev" />,
    nextArrow: <Arrow dir="next" />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: perRow.tablet } },
      { breakpoint: 640, settings: { slidesToShow: perRow.phone } },
    ],
  };
  return (
    <div className={`${styles.homeContentGap} home-carousel -mx-3.5`}>
      <Slider {...settings}>{children}</Slider>
    </div>
  );
}
