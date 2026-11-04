import { ArrowUpStroke } from "@boxicons/react";
import clsx from "clsx";
import { useEffect, useState } from "react";

const handleBackToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

function BackToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <button
      className={clsx(
        "fixed bottom-4 right-4 z-40 w-14 h-14 flex items-center justify-center border border-primary/40 bg-primary/15 backdrop-blur-sm rounded-full cursor-pointer text-primary font-bold transition duration-300 hover:bg-primary hover:text-background hover:-translate-y-1.5 hover:scale-108 hover:ring-5 hover:ring-primary/35 group active:-translate-y-1 active:scale-92 active:ring-0",
        isVisible
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0",
      )}
      onClick={handleBackToTop}
    >
      <ArrowUpStroke className="size-8 transition-transform duration-300 group-hover:-translate-y-1" />
    </button>
  );
}

export default BackToTopButton;
