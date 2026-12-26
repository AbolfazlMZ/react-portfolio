import { Link } from "react-router";
import {
  ArrowUpRight,
  Envelope,
  FolderCode,
  Github,
  Home,
  Linkedin,
  Telegram,
  User,
} from "@boxicons/react";

import { navLinks, profile } from "@/data/portfolio";
import Logo from "@/components/ui/Logo";

const navIcons = {
  "/home": Home,
  "/projects": FolderCode,
  "/about": User,
  "/contact": Envelope,
};

const socialIcons = [
  { label: "Telegram", href: "#", Icon: Telegram },
  { label: "LinkedIn", href: "#", Icon: Linkedin },
  { label: "GitHub", href: "#", Icon: Github },
];

function Footer() {
  return (
    <footer className="border-t border-white/10">
      <div className="container-x flex flex-col gap-10 py-14 md:flex-row md:items-start md:justify-between">
        <div className="max-w-xs">
          <Logo variant="plain" />
          <p className="mt-4 text-sm leading-relaxed text-secondary">
            {profile.tagline}
          </p>

          <div className="mt-6 flex gap-2">
            {socialIcons.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => e.preventDefault()}
                aria-label={label}
                className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/10 text-secondary transition-all duration-300 hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              >
                <Icon className="size-4.5" />
              </a>
            ))}
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.25em] text-secondary/70">
            Quick links
          </p>
          <ul className="grid grid-cols-2 gap-2 sm:flex sm:flex-col">
            {navLinks.map(({ to, label }) => {
              const Icon = navIcons[to];
              return (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex cursor-pointer items-center gap-3 rounded-xl border border-white/5 bg-white/2 px-3.5 py-2.5 text-sm text-secondary transition-all duration-300 hover:border-primary/30 hover:bg-white/5 hover:text-white sm:border-transparent sm:bg-transparent sm:px-0 sm:py-1.5 sm:hover:border-transparent sm:hover:bg-transparent"
                  >
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/5 text-secondary ring-1 ring-white/5 transition-colors duration-300 group-hover:bg-primary/15 group-hover:text-primary">
                      {Icon && <Icon className="size-4" />}
                    </span>
                    <span className="flex-1 capitalize">{label}</span>
                    <ArrowUpRight className="size-3.5 text-secondary/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="container-x flex flex-col items-center justify-between gap-2 border-t border-white/10 py-5 text-xs text-secondary sm:flex-row">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Built with React &amp; Tailwind CSS</p>
      </div>
    </footer>
  );
}

export default Footer;
