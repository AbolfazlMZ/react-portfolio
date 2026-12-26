import {
  ArrowUpRight,
  Envelope,
  Github,
  Linkedin,
  Telegram,
} from "@boxicons/react";

import { profile, socials } from "@/data/portfolio";
import PageHeader from "@/components/ui/PageHeader";

const icons = {
  Telegram,
  GitHub: Github,
  LinkedIn: Linkedin,
  Email: Envelope,
};

function Contact() {
  return (
    <>
      <title>{`${profile.name} | Contact`}</title>

      <div className="container-x">
        <PageHeader
          label="Contact"
          title="Let's talk."
          description="Have a question, feedback or a fresh idea? Reach out anytime. I usually reply within a day."
        />

        <section className="grid gap-4 pb-24 sm:grid-cols-2 md:pb-32 lg:grid-cols-3 lg:gap-6">
          {socials.map((social) => {
            const Icon = icons[social.label] ?? Envelope;
            return (
              <a
                key={social.label}
                href={social.href}
                onClick={(e) => e.preventDefault()}
                className="group flex cursor-pointer flex-col justify-between gap-12 rounded-2xl border border-white/10 bg-linear-to-b from-white/4 to-white/1 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/20 transition-colors duration-300 group-hover:bg-primary group-hover:text-background">
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-5 text-secondary transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </div>
                <div>
                  <p className="text-xs tracking-[0.15em] text-secondary uppercase">
                    {social.label}
                  </p>
                  <p className="mt-1.5 text-base font-medium break-all">
                    {social.handle}
                  </p>
                </div>
              </a>
            );
          })}
        </section>
      </div>
    </>
  );
}

export default Contact;
