import HeroSection from "./Components/HeroSection";
import doubleQuotation from "../../assets/images/double-quotation.png";
import ProjectsSection from "../../components/Sections/ProjectsSection/ProjectsSection";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import ContactSection from "../../components/Sections/ContactSection/ContactSection";
import AboutSection from "../../components/Sections/AboutSection/AboutSection";

import { projectsList } from "../../services/services";

function Home() {
  return (
    <>
      <title>Portfolio | Home</title>

      <section className="w-full min-h-[calc(100dvh-57px)] flex flex-col md:flex-row md:items-center md:justify-between gap-8 pt-8">
        <HeroSection />
      </section>

      <div className="flex justify-center items-center my-13 md:my-20">
        <div className="relative px-7 py-5 border border-secondary w-full lg:w-auto lg:p-8">
          <img
            src={doubleQuotation}
            alt="Quotation"
            className="absolute top-0 left-2 -translate-y-1/2 pointer-events-none w-9 px-2 py-1 bg-background"
          />

          <p className="font-medium text-sm text-center sm:text-xl">
            Where curiosity turns every challenge into an exciting discovery
          </p>

          <img
            src={doubleQuotation}
            alt="Quotation"
            className="absolute bottom-0 right-2 translate-y-1/2 rotate-180 pointer-events-none w-9 px-2 py-1 bg-background"
          />
        </div>
      </div>

      <section className="my-13 md:my-24">
        <SectionTitle
          sectionTitle="projects"
          link={{ label: "View all ~~>", to: "/projects" }}
        />

        <ProjectsSection projectsList={projectsList.slice(0, 4)} />
      </section>

      <section className="my-13 md:my-24">
        <SectionTitle sectionTitle="about-me" />

        <AboutSection isPage={false} />
      </section>

      <section className="my-13 md:my-24">
        <SectionTitle sectionTitle="contact" />

        <ContactSection />
      </section>
    </>
  );
}

export default Home;
