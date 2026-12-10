import Projects from "@/components/Projects";
import { ButtonLink, Section, Tag } from "@/components/ui";
import { education, experience, profile, projects, skills } from "@/lib/data";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-sand-deep/70 bg-cream/85 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#top" className="font-serif text-lg font-semibold">
            {profile.name}
          </a>
          <nav aria-label="Main" className="hidden gap-6 text-sm font-medium text-muted sm:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="hover:text-accent">
                {n.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 sm:pt-28">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-accent">{profile.role}</p>
          <h1 className="mt-4 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">
            Hi, I&apos;m Julia. I turn data and code into things that work.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">{profile.headline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#projects">See my projects</ButtonLink>
            <ButtonLink href={profile.github} variant="secondary">GitHub</ButtonLink>
            <ButtonLink href={profile.linkedin} variant="secondary">LinkedIn</ButtonLink>
            {profile.cv && <ButtonLink href={profile.cv} variant="secondary">Download CV</ButtonLink>}
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-6 border-t border-sand-deep pt-8 sm:grid-cols-4">
            {[
              ["3.5+", "years in international IT"],
              [String(projects.length), "portfolio projects"],
              ["R² 0.914", "best ML regression score"],
              ["130", "automated tests in NutriTrack"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="sr-only">{label}</dt>
                <dd className="font-serif text-3xl">{value}</dd>
                <dd className="mt-1 text-sm text-muted">{label}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="bg-sand/50">
          <Section id="about" eyebrow="About" title="Between technology and business">
            <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
              <div className="space-y-4 text-lg leading-relaxed">
                {profile.about.map((p) => (
                  <p key={p.slice(0, 20)}>{p}</p>
                ))}
              </div>
              <aside className="space-y-4 rounded-2xl bg-cream p-6 text-sm">
                <div>
                  <p className="font-semibold">Based in</p>
                  <p className="text-muted">{profile.location}</p>
                </div>
                <div>
                  <p className="font-semibold">Education</p>
                  <p className="text-muted">{education.degree}</p>
                  <p className="text-muted">{education.detail}</p>
                </div>
                <div>
                  <p className="font-semibold">Languages</p>
                  <p className="text-muted">{education.languages}</p>
                </div>
              </aside>
            </div>
          </Section>
        </div>

        <Section id="projects" eyebrow="Projects" title="Selected work">
          <Projects />
        </Section>

        <div className="bg-sand/50">
          <Section id="experience" eyebrow="Experience" title="Where I've worked">
            <ol className="relative space-y-10 border-l border-sand-deep pl-8">
              {experience.map((job) => (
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

        <Section id="skills" eyebrow="Skills" title="What I work with">
          <div className="grid gap-8 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <h3 className="mb-3 font-semibold">{s.group}</h3>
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
              <h3 className="mb-2 font-semibold">Education</h3>
              <p>{education.degree}</p>
              <p className="text-sm text-muted">{education.detail}</p>
              <p className="mt-1 text-sm text-muted">{education.schools}</p>
            </div>
            <div>
              <h3 className="mb-2 font-semibold">Courses</h3>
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
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sand-deep">Contact</p>
          <h2 className="mt-2 max-w-2xl font-serif text-3xl sm:text-4xl">
            Looking for a junior tech, data or business analyst role. Let&apos;s talk.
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
            © {new Date().getFullYear()} {profile.name} · Built with Next.js & Tailwind CSS
          </p>
        </div>
      </footer>
    </>
  );
}
