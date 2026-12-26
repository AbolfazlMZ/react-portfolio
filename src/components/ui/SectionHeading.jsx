import { Link } from "react-router";
import { ArrowRight } from "@boxicons/react";

function SectionHeading({ index, title, link, note }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-white/10 pb-4">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {index && <span className="text-xs font-medium text-primary">{index}</span>}
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h2>
        {note && (
          <span className="rounded-full border border-white/10 bg-white/2 px-2.5 py-1 text-[10px] font-medium tracking-[0.15em] text-secondary/70 uppercase">
            {note}
          </span>
        )}
      </div>

      {link && (
        <Link
          to={link.to}
          className="group inline-flex items-center gap-1.5 text-sm text-secondary transition-colors duration-300 hover:text-primary"
        >
          {link.label}
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

export default SectionHeading;