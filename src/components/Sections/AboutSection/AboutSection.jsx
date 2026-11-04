import { Link } from "react-router";

import aboutImage from "../../../assets/images/hero-image.png";
import dotShape from "../../../assets/images/dots-shape.png";

function AboutSection({ isPage }) {
  return (
    <div className="flex flex-col gap-12 items-center md:flex-row md:justify-between md:gap-8 ">
      <div className="h-1/2 md:h-auto md:w-1/2">
        <p className="text-secondary">
          Hello, welcome to a world of creativity and endless possibilities!{" "}
          <br /> <br />
          Every great journey begins with curiosity. Here, we turn ideas into
          skills through hands-on projects, interactive lessons, and practical
          coding experiences. From the basics of web design to modern
          programming techniques, discover new ways to create, experiment, and
          bring your ideas to life.
        </p>

        {!isPage && (
          <Link
            to="/about"
            type="button"
            className="px-4 py-2 border border-primary cursor-pointer bg-background font-medium transition-colors duration-300 hover:bg-primary/20 inline-block mt-8"
          >
            Read more -&gt;
          </Link>
        )}
      </div>

      <div className="h-1/2 md:h-auto md:w-1/2 relative text-right">
        <img
          src={aboutImage}
          alt="About Image"
          className="inline-block w-full lg:w-9/12 border-b border-primary relative md:bottom-8 z-40"
        />
        <img
          src={dotShape}
          alt="Shape"
          className="absolute top-8 left-12 z-30 md:left-10 md:hidden"
        />
      </div>
    </div>
  );
}

export default AboutSection;
