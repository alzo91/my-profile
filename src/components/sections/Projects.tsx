import { CodeXml } from "lucide-react";
import { Chip } from "@/components/ui/Chip";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { StoreLink, type Store } from "@/components/ui/StoreLink";
import { projects, tech, type Project, type TechId } from "@/content/projects";
import { detailRows } from "@/translations/sections/projects";
import { cn } from "@/utils/cn";
import { ProjectsBrowser, type BrowserItem } from "./projects/ProjectsBrowser";
import type { SectionProps } from "./types";

const stores: Store[] = ["googlePlay", "appStore", "web"];

function StackChips({ ids }: { ids: TechId[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {ids.map((id) => (
        <li key={id}>
          <Chip tone={tech[id].tone}>{tech[id].label}</Chip>
        </li>
      ))}
    </ul>
  );
}

/** "04 · PROJETOS": featured + grid cards with filters and in-place details (R-07). */
export function Projects({ locale, dict }: SectionProps) {
  const t = dict.projects;
  const onWord = locale === "pt-br" ? "no" : "on";

  function summary(project: Project, large: boolean) {
    const text = t.items[project.id];
    const { start, end } = project.period;
    const years = end && end !== start ? `${start}–${end}` : String(start);
    const tags = [
      ...project.platforms.map((p) => t.platforms[p]),
      ...(project.nativeModule ? [t.platforms.native] : []),
    ];
    const links = stores.filter((s) => project.links[s]);

    return (
      <div className="flex flex-col gap-4 pb-5">
        <div>
          <p className="mb-2 eyebrow text-muted">
            {text.domain} · {years}
          </p>
          <h3
            className={cn(
              "font-semibold text-text",
              large ? "text-[22px] lg:text-[26px]" : "text-xl lg:text-[22px]",
            )}
          >
            {text.name}
          </h3>
          <p className="mt-1 text-sm text-muted">{text.company}</p>
        </div>
        <p className="text-text">{text.oneLiner}</p>
        {text.highlight && (
          <p className="font-medium text-impact">
            <span aria-hidden>★ </span>
            {text.highlight}
          </p>
        )}
        <ul className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-(--radius-chip) bg-surface-raised px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-muted uppercase"
            >
              {tag}
            </li>
          ))}
        </ul>
        <StackChips ids={project.chips} />
        {project.internal ? (
          <p className="self-start rounded-(--radius-chip) border border-dashed border-border px-3 py-1 font-mono text-xs text-muted">
            {t.internal}
          </p>
        ) : (
          links.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {links.map((store) => (
                <StoreLink
                  key={store}
                  store={store}
                  href={project.links[store]!}
                  appName={text.name}
                  onWord={onWord}
                  newTabLabel={dict.common.external.newTab}
                />
              ))}
            </div>
          )
        )}
      </div>
    );
  }

  function details(project: Project) {
    const text = t.items[project.id];
    const rowClass = "grid gap-1 sm:grid-cols-[7.5rem_minmax(0,1fr)] sm:gap-4";
    const labelClass = "eyebrow flex items-center gap-1.5 pt-1 text-muted";
    return (
      <dl className="space-y-4 text-sm">
        {detailRows.map((row) => {
          const value = text[row];
          if (!value) return null;
          return (
            <div key={row} className={rowClass}>
              <dt className={labelClass}>
                {row === "native" && (
                  <CodeXml aria-hidden className="size-3.5" strokeWidth={1.5} />
                )}
                {t.rows[row]}
              </dt>
              <dd
                className={cn(
                  row === "impact" ? "font-medium text-impact" : "text-text",
                )}
              >
                {value}
              </dd>
            </div>
          );
        })}
        <div className={rowClass}>
          <dt className={labelClass}>{t.rows.stack}</dt>
          <dd>
            <StackChips ids={project.stack} />
          </dd>
        </div>
      </dl>
    );
  }

  const items: BrowserItem[] = projects.map((project) => ({
    id: project.id,
    featured: project.featured,
    platforms: project.platforms,
    nativeModule: project.nativeModule,
    summary: summary(project, project.featured),
    details: details(project),
  }));

  return (
    <Section id="projects" labelledBy="projects-title">
      <SectionHeader
        index="04"
        eyebrow={t.eyebrow}
        title={t.title}
        titleId="projects-title"
      />
      <ProjectsBrowser
        items={items}
        labels={{
          filters: t.filters,
          filterGroup: t.filters.label,
          count: t.count,
          expand: t.expand,
          collapse: t.collapse,
        }}
      />
    </Section>
  );
}
