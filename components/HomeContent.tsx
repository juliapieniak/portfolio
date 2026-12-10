"use client";

import LanguageSwitcher from "@/components/LanguageSwitcher";
import Projects from "@/components/Projects";
import { ButtonLink, Section, Tag } from "@/components/ui";
import { profile, skills } from "@/lib/data";
import { useI18n } from "@/lib/i18n";

const navKeys = ["about", "projects", "experience", "skills", "contact"] as const;

export default function HomeContent() {
  const { t } = useI18n();
  const education = t.education;

  return (
    <>
      <header className="sticky top-0 z-20 border-b border-sand-deep/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-serif text-lg font-semibold">
            {profile.name}
          </a>
          <div className="flex items-center gap-6">
            <nav aria-label="Main" className="hidden gap-6 text-sm font-medium text-muted sm:flex">
              {navKeys.map((key) => (
                <a key={key} href={`#${key}`} className="hover:text-accent">
                  {t.nav[key]}
                </a>
              ))}
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 sm:pt-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{t.hero.role}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            {t.hero.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{t.hero.headline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">{t.hero.seeProjects}</ButtonLink>
            <ButtonLink href={profile.github} variant="secondary">GitHub</ButtonLink>
            <ButtonLink href={profile.linkedin} variant="secondary">LinkedIn</ButtonLink>
            {profile.cv && <ButtonLink href={profile.cv} variant="secondary">{t.hero.downloadCv}</ButtonLink>}
          </div>
        </section>

        <div className="bg-sand/50">
          <Section id="about" eyebrow={t.about.eyebrow} title={t.about.title}>
            <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
              <div className="space-y-4 text-lg leading-relaxed">
                {t.about.paragraphs.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <aside className="space-y-4 rounded-2xl bg-cream p-6 text-sm">
                <div>
                  <p className="font-semibold">{t.about.basedIn}</p>
                  <p className="text-muted">{t.about.location}</p>
                </div>
                <div>
                  <p className="font-semibold">{t.about.education}</p>
                  <p className="text-muted">{education.degree}</p>
                  <p className="text-muted">{education.detail}</p>
                </div>
                <div>
                  <p className="font-semibold">{t.about.languages}</p>
                  <p className="text-muted">{education.languages}</p>
                </div>
              </aside>
            </div>
          </Section>
        </div>

        <Section id="projects" eyebrow={t.projects.eyebrow} title={t.projects.title}>
          <Projects />
        </Section>

        <div className="bg-sand/50">
          <Section id="experience" eyebrow={t.experience.eyebrow} title={t.experience.title}>
            <ol className="relative space-y-10 border-l border-sand-deep pl-8">
              {t.experience.jobs.map((job) => (
                <li key={job.company + job.period} className="relative">
                  <span aria-hidden className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 border-cream bg-accent" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl">
                      {job.role} · <span className="text-accent">{job.company}</span>
                    </h3>
                    <p className="text-sm text-muted">
                      {job.period} · {job.location}
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-muted">
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </Section>
        </div>

        <Section id="skills" eyebrow={t.skills.eyebrow} title={t.skills.title}>
          <div className="grid gap-8 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="mb-3 font-semibold">{t.skills.groups[s.group]}</h3>
                <div className="flex flex-wrap gap-2">
                  {s.items.map((i) => (
                    <Tag key={i}>{i}</Tag>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-14 grid gap-8 border-t border-sand-deep pt-10 sm:grid-cols-2">
            <div>
              <h3 className="mb-2 font-semibold">{education.title}</h3>
              <p>{education.degree}</p>
              <p className="text-sm text-muted">{education.detail}</p>
              <p className="mt-1 text-sm text-muted">{education.schools}</p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">{education.coursesTitle}</h3>
              <ul className="space-y-1 text-sm text-muted">
                {education.courses.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      </main>

      <footer id="contact" className="bg-ink text-cream">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand-deep">{t.contact.eyebrow}</p>
          <h2 className="mt-2 max-w-2xl font-serif text-3xl sm:text-4xl">
            {t.contact.title}
          </h2>
          <a
            href={`mailto:${profile.email}`}
            className="mt-8 inline-block font-serif text-2xl underline decoration-accent decoration-2 underline-offset-8 hover:text-sand-deep sm:text-3xl"
          >
            {profile.email}
          </a>
          <div className="mt-10 flex gap-6 text-sm font-semibold">
            <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-sand-deep">
              GitHub ↗
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-sand-deep">
              LinkedIn ↗
            </a>
          </div>
          <p className="mt-16 text-xs text-cream/50">
            © {new Date().getFullYear()} {profile.name} · {t.contact.builtWith}
          </p>
        </div>
      </footer>
    </>
  );
}
