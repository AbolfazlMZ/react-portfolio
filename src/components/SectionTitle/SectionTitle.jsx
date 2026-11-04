import { Link } from "react-router";

function SectionTitle({ sectionTitle, link = null, line = true }) {
  return (
    <div className="flex items-center justify-between gap-4 mb-8">
      <h2
        className={`relative text-3xl font-medium after:content-[""] after:h-0.5 after:w-[200%] after:absolute after:top-1/2 after:left-[calc(100%+1rem)] after:-translate-y-1/2 after:bg-primary after:hidden ${line && "md:after:block"}`}
      >
        <span className="text-primary">#</span>
        {sectionTitle}
      </h2>

      {link && (
        <Link
          to={link.to}
          className="font-medium transition-colors duration-300 hover:text-primary text-sm sm:text-base"
        >
          {link.label}
        </Link>
      )}
    </div>
  );
}

export default SectionTitle;
