import * as common from "./sections/common";
import * as hero from "./sections/hero";
import * as about from "./sections/about";
import * as numbers from "./sections/numbers";
import * as projects from "./sections/projects";
import * as experience from "./sections/experience";
import * as skills from "./sections/skills";
import * as ai from "./sections/ai";
import * as certifications from "./sections/certifications";
import * as contact from "./sections/contact";

export const ptBR = {
  common: common.pt,
  hero: hero.pt,
  about: about.pt,
  numbers: numbers.pt,
  projects: projects.pt,
  experience: experience.pt,
  skills: skills.pt,
  ai: ai.pt,
  certifications: certifications.pt,
  contact: contact.pt,
};

export type Dictionary = typeof ptBR;
