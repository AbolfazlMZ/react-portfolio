import { useEffect, useState } from "react";
import { ArrowUpStroke } from "@boxicons/react";
import clsx from "clsx";

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        })
      }
      className={clsx(
        "group fixed right-5 bottom-5 z-30 grid size-12 cursor-pointer place-items-center rounded-2xl border border-primary/25 bg-surface/80 text-primary shadow-[0_12px_40px_-12px_rgb(var(--primary)/0.5)] backdrop-blur-md transition-all duration-300 ease-out-expo hover:-translate-y-1 hover:border-primary hover:bg-primary hover:text-background hover:shadow-[0_16px_45px_-10px_rgb(var(--primary)/0.65)] active:scale-95",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <ArrowUpStroke className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </button>
  );
}

export default BackToTop;