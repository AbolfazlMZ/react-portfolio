import ProjectCard from "./ProjectCard/ProjectCard";

function ProjectsSection({ projectsList }) {
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 ">
      {projectsList.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  );
}

export default ProjectsSection;
