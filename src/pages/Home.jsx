import { Link } from "react-router";
import { ArrowRight, ArrowUpRight, QuoteLeftAlt } from "@boxicons/react";

import { profile, projects, skills } from "@/data/portfolio";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

const codeLines = [
  {
    indent: 0,
    parts: [
      { t: "const ", c: "text-secondary" },
      { t: "developer", c: "text-primary" },
      { t: " = {", c: "text-white/80" },
    ],
  },
  {
    indent: 1,
    parts: [
      { t: "name: ", c: "text-secondary" },
      { t: `"AbolfazlMZ"`, c: "text-white" },
      { t: ",", c: "text-white/80" },
    ],
  },
  {
    indent: 1,
    parts: [
      { t: "role: ", c: "text-secondary" },
      { t: `"Frontend Developer"`, c: "text-white" },
      { t: ",", c: "text-white/80" },
    ],
  },
  {
    indent: 1,
    parts: [
      { t: "focus: ", c: "text-secondary" },
      { t: "[", c: "text-primary" },
      { t: `"UI", "Motion", "Clean Code"`, c: "text-white" },
      { t: "]", c: "text-primary" },
      { t: ",", c: "text-white/80" },
    ],
  },
  {
    indent: 1,
    parts: [
      { t: "status: ", c: "text-secondary" },
      { t: `"open to work"`, c: "text-primary" },
      { t: ",", c: "text-white/80" },
    ],
  },
  {
    indent: 0,
    parts: [{ t: "};", c: "text-white/80" }],
  },
];

function Home() {
  return (
    <>
      <title>{`${profile.name} | ${profile.role}`}</title>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="grid-bg pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
        <div className="pointer-events-none absolute -top-40 right-[8%] size-112 rounded-full bg-primary/15 blur-[120px]" />
        <div className="pointer-events-none absolute -bottom-40 left-[10%] size-80 rounded-full bg-primary/10 blur-[100px]" />

        <div className="container-x relative grid items-center gap-14 py-16 md:py-24 lg:min-h-[calc(100dvh-4rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="flex flex-col gap-7">
            <div className="animate-fade-up inline-flex w-fit items-center gap-2 rounded-full border border-primary/20 bg-primary/6 px-3.5 py-1.5 text-xs text-secondary backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              Available for new projects
            </div>

            <h1 className="animate-fade-up max-w-xl text-3xl leading-[1.15] font-semibold tracking-tight sm:text-4xl lg:text-[3.4rem]">
              I build <span className="text-primary">clean, modern</span> web
              experiences.
            </h1>

            <p className="animate-fade-up max-w-md text-sm leading-relaxed text-secondary sm:text-base">
              Frontend developer focused on minimal interfaces, smooth motion
              and simple code. I turn ideas into fast, accessible products.
            </p>

            <div className="animate-fade-up flex flex-wrap items-center gap-3">
              <Link
                to="/projects"
                className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-background shadow-[0_10px_40px_-12px_rgb(199_120_221/0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:opacity-95"
              >
                View projects
                <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/2 px-6 py-3 text-sm font-medium text-white backdrop-blur transition-colors duration-300 hover:border-primary hover:text-primary"
              >
                Get in touch
              </Link>
            </div>

            <div className="animate-fade-up flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-secondary/80">
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-primary" />
                React &amp; Tailwind
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-primary" />
                Minimal UI
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-primary" />
                Smooth motion
              </span>
            </div>
          </div>

          {/* Minimal hero visual */}
          <div className="animate-fade-up relative mx-auto hidden w-full max-w-2xl md:block lg:mx-0 lg:max-w-none">
            <div className="pointer-events-none absolute -inset-10 rounded-full bg-primary/10 blur-3xl" />

            <div className="absolute -top-4 -right-3 z-10 inline-flex items-center gap-2 rounded-full border border-white/10 bg-background/80 px-3.5 py-1.5 text-xs text-secondary shadow-lg shadow-black/20 backdrop-blur-md">
              <span className="size-1.5 rounded-full bg-primary" />
              React · Tailwind · Vite
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-surface/80 shadow-2xl shadow-black/40 backdrop-blur transition-transform duration-500 hover:-translate-y-1">
              <div className="flex items-center gap-2 border-b border-white/10 px-5 py-3.5">
                <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="size-2.5 rounded-full bg-[#28c840]/80" />
                <span className="ml-2 text-xs text-secondary">
                  developer.js
                </span>
              </div>

              <pre className="overflow-x-auto p-6 font-mono text-xs leading-7 sm:text-sm">
                <code>
                  {codeLines.map((line, i) => (
                    <div key={i} style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                      {line.parts.map((part, j) => (
                        <span key={j} className={part.c}>
                          {part.t}
                        </span>
                      ))}
                    </div>
                  ))}
                </code>
              </pre>

              <div className="flex items-center gap-3 border-t border-white/10 bg-white/2 px-5 py-4 text-xs text-secondary">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-primary" />
                </span>
                Currently building creative projects
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="container-x py-16 md:py-20">
        <figure className="relative mx-auto max-w-3xl rounded-2xl border border-white/10 bg-white/2 px-6 py-12 text-center md:px-16">
          <QuoteLeftAlt className="mx-auto mb-5 size-7 text-primary" />
          <blockquote className="text-lg leading-relaxed font-medium tracking-tight md:text-2xl">
            Where curiosity turns every challenge into an exciting discovery.
          </blockquote>
          <figcaption className="mt-4 text-xs tracking-[0.2em] text-secondary uppercase">
            Personal motto
          </figcaption>
        </figure>
      </section>

      {/* Selected work */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading
          index="01"
          title="Selected work"
          note="Demo · Fictional projects"
          link={{ label: "All projects", to: "/projects" }}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {projects.slice(0, 4).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="container-x py-20 md:py-28">
        <SectionHeading index="02" title="About" />

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <p className="text-base leading-relaxed text-secondary">
              {profile.about}
              <br />
              <br />
              I enjoy turning complex ideas into simple, accessible interfaces
              and I am always learning something new.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex cursor-pointer items-center gap-1.5 text-sm text-primary transition-colors hover:text-white"
            >
              More about me
              <ArrowUpRight className="size-4" />
            </Link>
          </div>

          <div className="grid gap-4">
            {skills.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/2 p-5 transition-colors duration-300 hover:border-primary/30"
              >
                <h3 className="text-xs font-medium tracking-[0.15em] text-secondary uppercase">
                  {group.title}
                </h3>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/4 px-3 py-1 text-xs text-white"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container-x pb-24 md:pb-32">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/2 px-6 py-14 text-center md:px-12 md:py-20">
          <div className="pointer-events-none absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-medium tracking-[0.2em] text-primary uppercase">
              Contact
            </p>
            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
              Have an idea? Let's build something great.
            </h2>
            <Link
              to="/contact"
              className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-primary px-7 py-3 text-sm font-medium text-background transition-opacity duration-300 hover:opacity-90"
            >
              Start a conversation
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
