import type { ChipTone } from "@/components/ui/Chip";

/**
 * Language-neutral project facts (03-architecture.md §4).
 * Text people read lives in `src/translations/sections/projects.ts`, keyed by project id.
 */

export type Platform = "mobile" | "web" | "backend";

/**
 * Technology labels used in stack chips. Proper names, not translated.
 * The tone picks the chip dot: teal mobile, blue backend/cloud, purple AI, neutral others.
 */
export const tech = {
  reactNative: { label: "React Native", tone: "mobile" },
  reactNativeCli: { label: "React Native (CLI)", tone: "mobile" },
  expo: { label: "Expo", tone: "mobile" },
  expoWeb: { label: "Expo Web", tone: "mobile" },
  eas: { label: "EAS", tone: "mobile" },
  flutter: { label: "Flutter", tone: "mobile" },
  nativeModules: { label: "Native Modules", tone: "mobile" },
  redux: { label: "Redux", tone: "mobile" },
  reduxSaga: { label: "Redux-Saga", tone: "mobile" },
  zustand: { label: "Zustand", tone: "mobile" },
  contextApi: { label: "Context API", tone: "mobile" },
  typescript: { label: "TypeScript", tone: "neutral" },
  javascript: { label: "JavaScript", tone: "neutral" },
  styledComponents: { label: "styled-components", tone: "neutral" },
  nextjs: { label: "Next.js", tone: "neutral" },
  axios: { label: "Axios", tone: "neutral" },
  pix: { label: "PIX", tone: "neutral" },
  github: { label: "GitHub", tone: "neutral" },
  azureDevops: { label: "Azure DevOps", tone: "backend" },
  apolloGraphql: { label: "Apollo/GraphQL", tone: "backend" },
  nestjs: { label: "NestJS", tone: "backend" },
  prisma: { label: "Prisma", tone: "backend" },
  nodejs: { label: "Node.js", tone: "backend" },
  pm2: { label: "PM2", tone: "backend" },
  rest: { label: "REST", tone: "backend" },
  socketIo: { label: "Socket.IO", tone: "backend" },
  websocket: { label: "WebSocket (Socket.IO)", tone: "backend" },
  aws: { label: "AWS", tone: "backend" },
  mcp: { label: "MCP", tone: "ai" },
} as const satisfies Record<string, { label: string; tone: ChipTone }>;

export type TechId = keyof typeof tech;

export const projectIds = [
  "casasBahiaPay",
  "fieldy",
  "rondawebPatrol",
  "pontualle",
  "socialImpact",
  "monitorRondaweb",
  "controlKm",
] as const;
export type ProjectId = (typeof projectIds)[number];

export type Project = {
  id: ProjectId;
  /** Large card on top (R-07 AC4). */
  featured: boolean;
  /** Years shown in the eyebrow; `end` omitted for a single year. */
  period: { start: number; end?: number };
  platforms: Platform[];
  /** Matches the "Native modules" filter. */
  nativeModule: boolean;
  /** Short list shown on the card. */
  chips: TechId[];
  /** Full list shown in the expanded STACK row. */
  stack: TechId[];
  links: { googlePlay?: string; appStore?: string; web?: string };
  /** Internal app: neutral "Uso interno" tag instead of store links (R-07 AC6). */
  internal?: boolean;
};

export const projects: Project[] = [
  {
    id: "casasBahiaPay",
    featured: true,
    period: { start: 2025, end: 2026 },
    platforms: ["mobile"],
    nativeModule: false,
    chips: ["reactNativeCli", "pix", "mcp"],
    stack: ["reactNativeCli", "typescript", "pix", "github", "azureDevops"],
    links: {},
  },
  {
    id: "fieldy",
    featured: true,
    period: { start: 2022, end: 2025 },
    platforms: ["mobile", "web", "backend"],
    nativeModule: true,
    chips: ["reactNative", "nextjs", "nestjs", "aws"],
    stack: [
      "reactNative",
      "redux",
      "reduxSaga",
      "apolloGraphql",
      "styledComponents",
      "nextjs",
      "nestjs",
      "prisma",
      "aws",
    ],
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.fieldy&hl=pt_BR",
      appStore: "https://apps.apple.com/br/app/fieldy-2-0/id1619165297",
      web: "https://portal.fieldy.com.br/",
    },
  },
  {
    id: "rondawebPatrol",
    featured: false,
    period: { start: 2019, end: 2022 },
    platforms: ["mobile"],
    nativeModule: true,
    chips: ["reactNative", "nativeModules", "socketIo"],
    stack: ["reactNative", "nativeModules", "socketIo", "rest"],
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.ipatrol&hl=pt_BR",
      appStore: "https://apps.apple.com/br/app/rondaweb-patrol/id1509522501",
    },
  },
  {
    id: "pontualle",
    featured: false,
    period: { start: 2018, end: 2022 },
    platforms: ["mobile"],
    nativeModule: false,
    chips: ["reactNative", "rest"],
    stack: ["reactNative", "rest"],
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.pontuallemobile&hl=pt_BR",
      appStore: "https://apps.apple.com/br/app/pontualle/id1458142705",
    },
  },
  {
    id: "socialImpact",
    featured: false,
    period: { start: 2025 },
    platforms: ["mobile", "web"],
    nativeModule: false,
    chips: ["reactNative", "expo", "zustand"],
    stack: [
      "reactNative",
      "expo",
      "expoWeb",
      "eas",
      "zustand",
      "contextApi",
      "axios",
      "typescript",
    ],
    links: {},
  },
  {
    id: "monitorRondaweb",
    featured: false,
    period: { start: 2018, end: 2022 },
    platforms: ["web"],
    nativeModule: false,
    chips: ["javascript", "socketIo"],
    stack: ["javascript", "websocket", "rest"],
    links: {},
  },
  {
    id: "controlKm",
    featured: false,
    period: { start: 2021, end: 2022 },
    platforms: ["mobile", "backend"],
    nativeModule: false,
    chips: ["flutter", "nodejs", "pm2"],
    stack: ["flutter", "nodejs", "pm2"],
    links: {
      googlePlay:
        "https://play.google.com/store/apps/details?id=com.ineltec.appkms&hl=pt_BR",
    },
  },
];
