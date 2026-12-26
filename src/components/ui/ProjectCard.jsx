import { ArrowUpRight } from "@boxicons/react";

function ProjectCard({ project }) {
  return (
    <a
      href={project.link}
      onClick={(e) => e.preventDefault()}
      aria-label={`View ${project.name}`}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-linear-to-b from-white/4 to-white/1 transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_24px_70px_-28px_rgb(var(--primary)/0.5)]"
    >
      <div className="relative overflow-hidden">
        <img
          src={project.image}
          alt={project.name}
          loading="lazy"
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
        />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 via-background/10 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute top-4 left-4 rounded-full border border-white/10 bg-background/60 px-3 py-1 text-[11px] text-secondary backdrop-blur-md">
          {String(project.id).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">
            {project.name}
          </h3>
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/10 bg-white/3 text-secondary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-background">
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-secondary sm:text-base">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-white/10 bg-white/2 px-3 py-1 text-[11px] text-secondary transition-colors duration-300 group-hover:border-primary/20 group-hover:text-white/80"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default ProjectCard;
