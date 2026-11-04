import heroImage from "../../../assets/images/hero-image.png";
import outlineShape from "../../../assets/images/outline-shape.svg";
import dotsShape from "../../../assets/images/dots-shape.png";
import { Link } from "react-router";

function HeroSection() {
  return (
    <>
      <div className="h-1/2 md:h-auto flex flex-col items-start gap-16 md:gap-8 md:w-1/2">
        <h2 className="text-3xl lg:text-4xl font-semibold">
          Soufi is a <span className="text-primary">teacher</span> <br /> and{" "}
          <span className="text-primary">front-end developer</span>
        </h2>

        <p className="text-secondary">
          Focuses on teaching front-end programming languages and shows you how
          it’s done with fun!
        </p>

        <Link
          to="/contact"
          className="hidden md:inline-block px-4 py-2 border border-primary bg-background cursor-pointer font-medium transition-colors duration-300 hover:bg-primary/20"
        >
          Contact me!!
        </Link>
      </div>

      <div className="h-1/2 md:h-auto md:w-1/2">
        <div className="relative">
          <div className="relative pointer-events-none">
            <img
              src={heroImage}
              alt="Hero Image"
              className="block w-full relative z-40"
            />

            <img
              src={outlineShape}
              alt="Outline Shape"
              className="absolute top-15 left-0 z-0 size-25 md:size-38 md:right-0 md:left-auto md:top-1/2 md:-translate-y-1/2"
            />

            <img
              src={dotsShape}
              alt="Dots Shape"
              className="absolute bottom-8 right-8 z-40 size-14 md:hidden"
            />
          </div>

          <div className="w-full bg-background border border-secondary p-2 flex gap-2.5 items-center sm:justify-center relative z-40 -top-0.5">
            <div className="size-4 bg-primary md:hidden" />

            <p className="font-medium md:text-center">
              Currently working on{" "}
              <span className="font-semibold text-white">Portfolio</span>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default HeroSection;
