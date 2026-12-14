/**
 * Skills by group (R-09), from CLAUDE.md "Competências".
 * Labels are proper names and are not translated; the few that contain
 * words (e.g. "arquitetura hexagonal") use `labelKey` into the skills dictionary.
 */

/** Display order: the three "proof" groups first (R-09 AC3). */
export const skillGroups = [
  "mobile",
  "backend",
  "ai",
  "frontend",
  "cloud",
  "quality",
  "architecture",
] as const;
export type SkillGroup = (typeof skillGroups)[number];

/** Groups shown with a stronger border and tinted header. */
export const featuredSkillGroups: readonly SkillGroup[] = [
  "mobile",
  "backend",
  "ai",
];

/** Keys of translated labels in `dict.skills.labels`. */
export type SkillLabelKey = "ollama" | "hexagonal";

export type Skill =
  | { group: SkillGroup; label: string }
  | { group: SkillGroup; labelKey: SkillLabelKey };

const group =
  (g: SkillGroup) =>
  (...labels: string[]): Skill[] =>
    labels.map((label) => ({ group: g, label }));

export const skills: Skill[] = [
  ...group("mobile")(
    "React Native (CLI · Expo)",
    "Flutter",
    "TypeScript",
    "Redux",
    "Redux-Saga",
    "Context API",
    "Zustand",
    "Reanimated",
    "Moti",
    "Native Modules (Android)",
    "RealmDB",
    "SQLite",
    "Firebase",
    "offline-first",
    "OTA (CodePush, Expo Updates)",
  ),
  ...group("backend")(
    "Node.js",
    "NestJS",
    "Fastify",
    "Express",
    "GraphQL",
    "REST",
    "WebSocket (Socket.IO)",
    "Prisma",
    "TypeORM",
    "Sequelize",
    "PostgreSQL",
  ),
  ...group("ai")(
    "Claude Code",
    "GitHub Copilot (VS Code · CLI)",
    "Cursor",
    "MCP (Jira, Figma, GitHub, Context7)",
    "n8n",
  ),
  { group: "ai", labelKey: "ollama" },
  ...group("frontend")(
    "React",
    "Next.js",
    "Tailwind CSS",
    "Styled-Components",
    "Ant Design",
  ),
  ...group("cloud")(
    "AWS (Lambda, RDS, S3, ECR, App Runner)",
    "Serverless Framework",
    "Docker",
    "GitLab CI/CD",
    "Azure DevOps",
    "App Center",
    "EAS",
  ),
  ...group("quality")(
    "Jest",
    "Supertest (E2E)",
    "ESLint",
    "SonarQube",
    "Sentry",
  ),
  ...group("architecture")("DDD"),
  { group: "architecture", labelKey: "hexagonal" },
  ...group("architecture")(
    "SOLID",
    "Event Storming",
    "Spec Driven Development",
  ),
];

export function skillsByGroup(g: SkillGroup): Skill[] {
  return skills.filter((s) => s.group === g);
}
