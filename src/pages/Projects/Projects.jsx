import PageTitle from "../../components/PageTitle/PageTitle";
import ProjectsSection from "../../components/Sections/ProjectsSection/ProjectsSection";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

import { projectsList } from "../../services/services";

function Projects() {
  return (
    <>
      <title>Portfolio | Projects</title>

      <section className="min-h-[calc(100dvh-57px)] pb-12">
        <PageTitle title="projects" desc="List of my projects" />

        <SectionTitle sectionTitle="complete-apps" line={false} />

        <ProjectsSection projectsList={projectsList} />
      </section>
    </>
  );
}

export default Projects;
