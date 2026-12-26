import { Link } from "react-router";
import clsx from "clsx";
import icon from "@/assets/images/icon.svg";
import { profile } from "@/data/portfolio";

function Logo({ onClick, variant = "boxed" }) {
  const isBoxed = variant === "boxed";

  return (
    <Link
      to="/home"
      onClick={onClick}
      className={clsx(
        "group inline-flex cursor-pointer items-center gap-2.5 transition-colors duration-300",
        isBoxed &&
          "rounded-xl border border-white/10 bg-white/3 px-3 py-2 hover:border-primary/40 hover:bg-primary/10",
      )}
      aria-label={`${profile.name} — home`}
    >
      <img
        src={icon}
        alt=""
        className={clsx("size-4.5", !isBoxed && "opacity-80 transition-opacity duration-300 group-hover:opacity-100")}
      />
      <span
        className={clsx(
          "font-bold tracking-tight",
          isBoxed ? "text-sm sm:text-base" : "text-base",
        )}
      >
        Abolfazl<span className="text-primary">MZ</span>
      </span>
    </Link>
  );
}

export default Logo;
