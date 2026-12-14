/**
 * Sub-path the site is served from on GitHub Pages ("/profile", or "" at the root).
 * Set at build time by CI from the repo name (NEXT_PUBLIC_BASE_PATH); empty in local dev.
 * next/link and next/font add it on their own; raw <a>, scripts and metadata URLs use `withBase`.
 */
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(
  /\/+$/,
  "",
);

/** "/resume/cv.pdf" → "/profile/resume/cv.pdf". */
export function withBase(path: string): string {
  return `${basePath}${path}`;
}
