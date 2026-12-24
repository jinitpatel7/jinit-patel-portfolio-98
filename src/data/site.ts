export const site = {
  name: "Jinit Patel",
  url: "https://www.jinitpatel.org",
  description:
    "Jinit Patel is an aerospace engineer working in propulsion, fluid systems, CFD and hands-on fabrication. Projects, experience and photography.",
  email: "patel.4780@osu.edu",
  phone: { label: "(740) 803-4681", href: "tel:+17408034681" },
  linkedin: { label: "linkedin.com/in/jinitpatel1", href: "https://www.linkedin.com/in/jinitpatel1/" },
  github: { label: "github.com/jinitpatel7", href: "https://github.com/jinitpatel7" },
  resume: { href: "/Patel_Jinit_Resume.pdf", filename: "Jinit_Patel_Resume.pdf" },
  formAction: "https://formspree.io/f/xpwvoljo",
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const;
