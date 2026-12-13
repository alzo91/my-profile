/**
 * Career timeline (R-08), newest first. Language-neutral facts only:
 * roles, bullets and meta lines live in src/translations/sections/experience.ts.
 */

/** Visual category of a stack chip: teal mobile, blue backend/cloud, purple AI. */
export type StackTone = "mobile" | "backend" | "ai" | "neutral";

export type StackItem = { label: string; tone: StackTone };

/** Era markers on the timeline (R-08 AC4). */
export const eras = ["fullstack-ai", "mobile", "early"] as const;
export type Era = (typeof eras)[number];

export const experienceIds = [
  "invillia",
  "pasquali",
  "fieldy",
  "ineltec-mobile",
  "rhemasystem",
  "ineltec-support",
] as const;
export type ExperienceId = (typeof experienceIds)[number];

export type ExperienceEntry = {
  id: ExperienceId;
  company: string;
  /** Client the role was allocated to, when it differs from the employer. */
  client?: string;
  /** Year-month strings, formatted with `formatMonth`. */
  period: { start: string; end: string };
  era: Era;
  stack: StackItem[];
};

const m = (label: string): StackItem => ({ label, tone: "mobile" });
const b = (label: string): StackItem => ({ label, tone: "backend" });
const a = (label: string): StackItem => ({ label, tone: "ai" });
const n = (label: string): StackItem => ({ label, tone: "neutral" });

export const experience: ExperienceEntry[] = [
  {
    id: "invillia",
    company: "Invillia",
    client: "Casas Bahia Pay",
    period: { start: "2025-12", end: "2026-12" },
    era: "fullstack-ai",
    stack: [
      m("React Native (CLI)"),
      n("PIX"),
      a("GitHub Copilot"),
      a("MCP"),
      n("GitHub"),
      n("Azure DevOps"),
    ],
  },
  {
    id: "pasquali",
    company: "Pasquali Solution",
    period: { start: "2025-08", end: "2025-11" },
    era: "fullstack-ai",
    stack: [
      m("React Native"),
      m("Expo"),
      m("Expo Web"),
      b("EAS"),
      m("Zustand"),
      n("TypeScript"),
    ],
  },
  {
    id: "fieldy",
    company: "Fieldy",
    period: { start: "2022-02", end: "2025-12" },
    era: "fullstack-ai",
    stack: [
      m("React Native"),
      m("Redux-Saga"),
      m("Native Modules (Android)"),
      b("GraphQL"),
      n("Next.js"),
      b("NestJS"),
      b("Prisma"),
      b("AWS"),
    ],
  },
  {
    id: "ineltec-mobile",
    company: "Ineltec Tecnologias",
    period: { start: "2017-07", end: "2022-01" },
    era: "mobile",
    stack: [
      m("React Native"),
      m("Flutter"),
      m("Native Modules (Android)"),
      b("Node.js"),
      b("Socket.IO"),
      b("PostgreSQL"),
    ],
  },
  {
    id: "rhemasystem",
    company: "Rhemasystem",
    period: { start: "2013-04", end: "2017-06" },
    era: "early",
    stack: [
      n("VB.NET"),
      n("VB6"),
      n("SQL Server"),
      n("InterSystems Caché (IRIS)"),
    ],
  },
  {
    id: "ineltec-support",
    company: "Ineltec Tecnologias",
    period: { start: "2009-02", end: "2013-03" },
    era: "early",
    stack: [
      n("Linux (CentOS)"),
      n("Apache/Tomcat"),
      n("PHP"),
      n("PostgreSQL"),
      n("Elastix (Asterisk)"),
    ],
  },
];
