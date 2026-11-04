import PageTitle from "../../components/PageTitle/PageTitle";
import ContactSection from "../../components/Sections/ContactSection/ContactSection";

function Contact() {
  return (
    <>
      <title>Portfolio | Contact</title>

      <section className="min-h-[calc(100dvh-57px)] pb-12">
        <PageTitle title="contact" />

        <ContactSection />
      </section>
    </>
  );
}

export default Contact;
