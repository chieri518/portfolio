import { email, github, linkedin } from "../assets";

// Temporarily hidden. Set back to true to bring them back: the Experience
// page (its navbar link, its route, and the "Where I've worked" logos on the
// home page, which link to it) and the Resume button on the home page.
export const showExperience = false;
export const showResume = false;

const allNavLinks = [
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "story",
    title: "My Story",
  },
];

export const navLinks = allNavLinks.filter(
  (link) => showExperience || link.id !== "experience",
);

// Shown in the navbar and footer.
export const socials = [
  {
    id: "email",
    label: "Email",
    icon: email,
    link: "mailto:chieriabe518@gmail.com",
  },
  {
    id: "github",
    label: "GitHub",
    icon: github,
    link: "https://github.com/chieri518",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    icon: linkedin,
    link: "https://www.linkedin.com/in/chieriabe/",
  },
];
