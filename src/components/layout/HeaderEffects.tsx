"use client";

import { useEffect } from "react";
import { navSectionIds, sectionIds } from "@/content/profile";

const SCROLL_THRESHOLD = 24;

/**
 * Behaviour for the server-rendered header, done with DOM attributes so the
 * markup stays a server component and the client JS stays tiny:
 * - `data-scrolled` on the header after 24px of scroll (surface bg + border + blur);
 * - `data-active` / `aria-current="location"` on `[data-nav-link]` anchors for the
 *   section in the middle band of the viewport (R-01 AC2).
 */
export function HeaderEffects({ headerId }: { headerId: string }) {
  useEffect(() => {
    const header = document.getElementById(headerId);
    if (!header) return;
    const onScroll = () => {
      header.dataset.scrolled = String(window.scrollY > SCROLL_THRESHOLD);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headerId]);

  useEffect(() => {
    const navIds = new Set<string>(navSectionIds);
    const visible = new Set<string>();

    const setActive = (id: string | null) => {
      document
        .querySelectorAll<HTMLAnchorElement>("[data-nav-link]")
        .forEach((link) => {
          const active = link.dataset.navLink === id;
          link.dataset.active = String(active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
    };

    const lastNavId = navSectionIds[navSectionIds.length - 1];
    let activeId: string | null | undefined;
    const update = () => {
      // A short last section may never reach the band: at the page bottom it wins.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      // Otherwise the last section (in page order) crossing the band wins.
      const current = atBottom
        ? lastNavId
        : [...sectionIds].reverse().find((id) => visible.has(id));
      const next = current && navIds.has(current) ? current : null;
      if (next !== activeId) {
        activeId = next;
        setActive(next);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        update();
      },
      // A thin band around 40% of the viewport height.
      { rootMargin: "-40% 0px -55% 0px" },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return null;
}
