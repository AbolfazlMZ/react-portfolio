import { profile, projects } from "@/data/portfolio";
import PageHeader from "@/components/ui/PageHeader";
import ProjectCard from "@/components/ui/ProjectCard";

function Projects() {
  return (
    <>
      <title>{`${profile.name} | Projects`}</title>

      <div className="container-x">
        <PageHeader
          label="Work"
          title="Projects"
          description="A collection of practice and demo projects. Everything here is for learning and showcase."
        />

        <section className="pb-24 md:pb-32">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default Projects;
