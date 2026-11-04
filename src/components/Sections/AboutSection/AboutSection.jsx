import { Link } from "react-router";

import aboutImage from "../../../assets/images/about-image.png";
import dotShape from "../../../assets/images/dots-shape.png";

function AboutSection({ isPage }) {
  return (
    <div className="flex flex-col gap-12 items-center md:flex-row md:justify-between md:gap-8 ">
      <div className="h-1/2 md:h-auto md:w-1/2">
        <p className="text-secondary">
          Hello, i’m Soufi! Founder of Soufi Learn. <br /> <br />
          At Sufi Learn, we believe learning should be fun, practical, and
          inspiring. Our mission is to empower students and aspiring programmers
          with high-quality, project-based education that blends theory with
          real-world application. From HTML and CSS to JavaScript and beyond, we
          provide step-by-step guidance, practical examples, and a supportive
          community to help learners succeed.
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
