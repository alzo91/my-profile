/**
 * Certifications (R-11), from CLAUDE.md. Titles are the official course names
 * and stay in Portuguese in both locales, so they live here and not in translations.
 */
export type Certification = {
  title: string;
  issuer: string;
  year: number;
  url: string;
};

export const certifications: Certification[] = [
  {
    title: "Domain Driven Design",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/8231f883-47af-49e3-8c25-78e71de88e97/",
  },
  {
    title: "DDD: Modelagem Tática e Patterns",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/6deb5c55-27f7-4852-9d08-34e846133975/",
  },
  {
    title: "Arquitetura Hexagonal",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/a6745c76-263b-481e-8be9-cd936c1dfafb/",
  },
  {
    title: "Fundamentos da Arquitetura de Software",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/bc6d8126-2b3e-4f91-bed2-7b5b60fe75fb/",
  },
  {
    title: "Event Storming na Prática",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/0a88f2d1-f741-47c7-8ea5-048861f6aa7d/",
  },
  {
    title: "Comunicação entre Sistemas",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/d99b1807-c900-4979-969f-9762f845234b/",
  },
  {
    title: "SOLID Express",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/cd9cd295-76b5-4677-8e89-cffe01d1a4e7/",
  },
  {
    title: "Docker",
    issuer: "Full Cycle",
    year: 2024,
    url: "https://fullcycle.com.br/certificado/a7adf795-daa5-4d1a-bd3d-fc637cff0ff9/",
  },
  {
    title: "Node.js",
    issuer: "Rocketseat",
    year: 2019,
    url: "https://app.rocketseat.com.br/certificates/dee6240d-b728-4f6f-8914-8e5aeb029985",
  },
];
