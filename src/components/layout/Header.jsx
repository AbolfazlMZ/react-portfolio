import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import {
  ArrowUpRight,
  Envelope,
  FolderCode,
  Github,
  Home,
  Linkedin,
  Menu,
  Telegram,
  User,
  X,
} from "@boxicons/react";
import clsx from "clsx";

import { navLinks } from "@/data/portfolio";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";
import Logo from "@/components/ui/Logo";

const navIcons = {
  "/home": Home,
  "/projects": FolderCode,
  "/about": User,
  "/contact": Envelope,
};

const mobileSocials = [
  { label: "Telegram", href: "#", Icon: Telegram },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "GitHub", href: "#", Icon: Github },
];

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useLockBodyScroll(open);

  const handleLogoClick = () => {
    setOpen(false);
    if (pathname === "/home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-background/75 backdrop-blur-md">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Logo onClick={handleLogoClick} />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-1 rounded-full border border-white/10 bg-white/3 p-1">
              {navLinks.map(({ to, label }) => {
                const Icon = navIcons[to];
                return (
                  <li key={to}>
                    <NavLink
                      to={to}
                      className={({ isActive }) =>
                        clsx(
                          "group flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm capitalize transition-all duration-300",
                          isActive
                            ? "bg-primary/15 text-primary ring-1 ring-primary/30"
                            : "text-secondary hover:bg-white/5 hover:text-white",
                        )
                      }
                    >
                      {Icon && (
                        <Icon className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
                      )}
                      {label}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <Link
            to="/contact"
            className="group hidden cursor-pointer items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-sm text-secondary transition-all duration-300 hover:border-primary/50 hover:text-primary md:inline-flex"
          >
            Let's talk
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 cursor-pointer place-items-center rounded-xl border border-white/10 text-secondary transition-colors duration-300 hover:border-primary/50 hover:text-primary md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      {/* Mobile backdrop */}
      <button
        type="button"
        aria-label="Close menu"
        tabIndex={open ? 0 : -1}
        onClick={() => setOpen(false)}
        className={clsx(
          "fixed inset-0 z-55 cursor-pointer bg-black/60 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />

      {/* Mobile sidebar */}
      <aside
        id="mobile-menu"
        aria-hidden={!open}
        inert={!open}
        className={clsx(
          "fixed inset-y-0 right-0 z-60 flex w-[86%] max-w-sm flex-col border-l border-white/10 bg-surface/95 shadow-2xl backdrop-blur-xl transition-transform duration-500 ease-out-expo md:hidden",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <Logo onClick={handleLogoClick} />
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 text-secondary transition-colors duration-300 hover:border-primary hover:text-primary"
          >
            <X className="size-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto overscroll-contain px-6 py-7">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-secondary/70">
            Navigation
          </p>

          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-2">
              {navLinks.map(({ to, label }, i) => {
                const Icon = navIcons[to];
                return (
                  <li key={to}>
                    <NavLink
                      to={to}
                      onClick={() => setOpen(false)}
                      className={({ isActive }) =>
                        clsx(
                          "group flex cursor-pointer items-center gap-4 rounded-2xl border px-4 py-3.5 transition-all duration-300",
                          isActive
                            ? "border-primary/40 bg-primary/10 text-white"
                            : "border-white/5 bg-white/2 text-secondary hover:border-white/15 hover:bg-white/5 hover:text-white",
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <span
                            className={clsx(
                              "grid size-10 shrink-0 place-items-center rounded-xl transition-colors duration-300",
                              isActive
                                ? "bg-primary text-background"
                                : "bg-white/5 text-secondary group-hover:text-primary",
                            )}
                          >
                            {Icon && <Icon className="size-5" />}
                          </span>
                          <span className="flex-1 text-lg font-medium capitalize tracking-tight">
                            {label}
                          </span>
                          <span className="text-[11px] text-secondary/60">
                            0{i + 1}
                          </span>
                          <ArrowUpRight
                            className={clsx(
                              "size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
                              isActive ? "text-primary" : "text-secondary/50",
                            )}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mt-auto pt-10">
            <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.25em] text-secondary/70">
              Get in touch
            </p>
            <Link
              to="/contact"
              onClick={() => setOpen(false)}
              className="flex cursor-pointer items-center justify-between rounded-2xl bg-primary px-5 py-3.5 text-sm font-semibold text-background transition-opacity duration-300 hover:opacity-90"
            >
              Let's talk
              <ArrowUpRight className="size-4" />
            </Link>

            <div className="mt-5 flex items-center gap-2">
              {mobileSocials.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  onClick={(e) => e.preventDefault()}
                  aria-label={label}
                  className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/10 text-secondary transition-colors duration-300 hover:border-primary hover:text-primary"
                >
                  <Icon className="size-4.5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Header;
