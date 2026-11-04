import PageTitle from "../../components/PageTitle/PageTitle";
import AboutSection from "../../components/Sections/AboutSection/AboutSection";

function About() {
  return (
    <>
      <title>Portfolio | About-Me</title>

      <section className="min-h-[calc(100dvh-57px)] pb-12">
        <PageTitle title="about-me" desc="Who am i?" />

        <AboutSection isPage={true} />
      </section>
    </>
  );
}

export default About;
