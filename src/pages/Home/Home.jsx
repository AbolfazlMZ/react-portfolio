import HeroSection from "./Components/HeroSection";
import doubleQuotation from "../../assets/images/double-quotation.png";

function Home() {
  return (
    <>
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
            Where learning is more interesting than fun.
          </p>

          <img
            src={doubleQuotation}
            alt="Quotation"
            className="absolute bottom-0 right-2 translate-y-1/2 rotate-180 pointer-events-none w-9 px-2 py-1 bg-background"
          />
        </div>
      </div>
    </>
  );
}

export default Home;
