import { NavLink } from "react-router";
import { useState } from "react";
import { Github, Linkedin, Menu, Telegram, X } from "@boxicons/react";
import clsx from "clsx";

import { navLinks } from "../../services/services";
import LogoBrand from "../LogoBrand/LogoBrand";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <header className="sticky top-0 right-0 z-50 w-full bg-background border-b border-white/5">
      <div className="md:container md:px-[5%] flex justify-between items-center p-4">
        <LogoBrand />

        <nav>
          <ul
            className={clsx(
              "absolute z-40 md:static top-[57px] left-0 flex flex-col md:flex-row gap-8 md:gap-8 w-full h-[calc(100dvh-57px)] md:h-auto bg-background px-4 pt-20 md:pt-0 transition-transform duration-300 overflow-y-auto md:overflow-visible",
              isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0",
            )}
          >
            {navLinks.map(({ to, label }) => (
              <li key={label}>
                <NavLink
                  to={to}
                  end
                  className={({ isActive }) =>
                    clsx(
                      "relative font-medium text-3xl text-secondary transition-colors duration-300 hover:text-white after:w-full after:h-0.5 after:bg-primary after:absolute after:-bottom-1 after:left-0 after:scale-x-0 after:rounded-sm after:transition-transform after:duration-300 after:origin-left hover:after:scale-x-100 md:text-base md:font-normal",
                      isActive && "text-white after:scale-x-100",
                    )
                  }
                  onClick={handleToggleMenu}
                >
                  <span className="text-primary">#</span>
                  {label}
                </NavLink>
              </li>
            ))}

            <div className="mt-40 mb-4 flex justify-center gap-8 md:hidden">
              <a href="#" className="cursor-pointer">
                <Telegram className="size-16 text-secondary transition-colors duration-300 hover:text-white" />
              </a>

              <a href="#" className="cursor-pointer">
                <Linkedin className="size-16 text-secondary transition-colors duration-300 hover:text-white" />
              </a>

              <a href="#" className="cursor-pointer">
                <Github className="size-16 text-secondary transition-colors duration-300 hover:text-white" />
              </a>
            </div>
          </ul>
        </nav>

        <button
          type="button"
          className="cursor-pointer md:hidden"
          onClick={handleToggleMenu}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export default Header;
