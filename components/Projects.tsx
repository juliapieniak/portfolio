"use client";

import Image from "next/image";
import { useState } from "react";
import { projects, type Project, type ProjectCategory } from "@/lib/data";
import { Tag } from "./ui";

const filters: ("All" | ProjectCategory)[] = ["All", "Web", "AI / ML", "Data"];

function ProjectVisual({ project }: { project: Project }) {
  if (project.images.length === 0) {
    // No screenshot: a small "browser window" preview linking to the live demo.
    return (
      <a
        href={project.demo ?? project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full min-h-56 flex-col overflow-hidden rounded-2xl border border-sand-deep bg-cream shadow-sm"
      >
        <div className="flex items-center gap-1.5 border-b border-sand-deep bg-sand px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
          <span className="h-2.5 w-2.5 rounded-full bg-sand-deep" />
          <span className="ml-3 truncate text-xs text-muted">{project.demo?.replace("https://", "")}</span>
        </div>
        <div className="flex flex-1 flex-col justify-center gap-3 p-6">
          <p className="font-serif text-2xl">{project.title}</p>
          <p className="text-sm text-muted">Dashboard · Meal planner · Recipes · Goals</p>
          <span className="mt-2 text-sm font-semibold text-accent group-hover:underline">Open live demo →</span>
        </div>
      </a>
    );
  }

  const [main, ...rest] = project.images;
  return (
    <div className="flex flex-col gap-3">
      <div className="overflow-hidden rounded-2xl border border-sand-deep bg-white shadow-sm">
        <Image
          src={main.src}
          alt={main.alt}
          width={main.width}
          height={main.height}
          className="h-auto w-full"
          sizes="(min-width: 1024px) 480px, 100vw"
        />
      </div>
      {rest.length > 0 && (
        <details className="group text-sm text-muted">
          <summary className="cursor-pointer select-none font-medium hover:text-accent">
            {rest.length === 1 ? `More: ${rest[0].alt.toLowerCase()}` : `More screenshots (${rest.length})`}
          </summary>
          <div className="mt-3 flex flex-col gap-3">
            {rest.map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-2xl border border-sand-deep bg-white">
                <Image
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 480px, 100vw"
                />
                {rest.length > 1 && <figcaption className="px-3 py-2 text-xs">{img.alt}</figcaption>}
              </figure>
            ))}
          </div>
        </details>
      )}
    </div>
  );
}

function ProjectCard({ project, reverse }: { project: Project; reverse: boolean }) {
  return (
    <article className="grid items-start gap-8 rounded-3xl bg-sand/60 p-6 sm:p-8 lg:grid-cols-2">
      <div className={reverse ? "lg:order-2" : ""}>
        <ProjectVisual project={project} />
      </div>
      <div className="flex flex-col gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">{project.category}</p>
          <h3 className="mt-1 font-serif text-2xl">{project.title}</h3>
          <p className="text-muted">{project.tagline}</p>
        </div>
        <p className="leading-relaxed">{project.description}</p>
        <ul className="space-y-1.5 text-sm">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-2">
              <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{h}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 pt-1 text-sm font-semibold">
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Live demo ↗
            </a>
          )}
          {project.github ? (
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              Code on GitHub ↗
            </a>
          ) : (
            <span className="text-muted">Code coming soon</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((p) => active === "All" || p.category === active);

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setActive(f)}
            aria-pressed={active === f}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              active === f ? "bg-ink text-cream" : "border border-ink/15 text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="flex flex-col gap-8">
        {visible.map((p, i) => (
          <ProjectCard key={p.slug} project={p} reverse={i % 2 === 1} />
        ))}
      </div>
    </div>
  );
}
