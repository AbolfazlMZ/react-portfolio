import clsx from "clsx";

function ProjectCard({ project }) {
  return (
    <article className="bg-background border border-secondary overflow-clip transition-transform duration-300 hover:-translate-y-1">
      <img
        src={project.image}
        alt={project.name}
        className="block w-full aspect-video object-cover object-center"
      />

      <div className="py-2 px-4 border-y border-secondary flex items-center gap-4">
        {project.technologies.map((tech) => (
          <span key={tech} className="text-secondary">
            {tech}
          </span>
        ))}
      </div>

      <div className="p-4 ">
        <h3 className="text-2xl font-medium">{project.name}</h3>

        <p className="my-4 text-secondary">{project.description}</p>

        <div className="flex items-center justify-start gap-4">
          {project.buttons.map((button) => (
            <a
              key={button.label}
              href={button.url}
              target="_blank"
              rel="noopener noreferrer"
              className={clsx(
                "px-4 py-2 border font-medium transition-colors duration-300",
                button.label === "Live <~>"
                  ? "border-primary hover:bg-primary/20"
                  : "border-secondary hover:bg-secondary/20",
              )}
              onClick={(e) => e.preventDefault()}
            >
              {button.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
