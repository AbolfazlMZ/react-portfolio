import { profile, skills } from "@/data/portfolio";
import PageHeader from "@/components/ui/PageHeader";

const values = [
  {
    index: "01",
    title: "Minimal by default",
    text: "Remove noise. Keep only what helps the user reach the goal.",
  },
  {
    index: "02",
    title: "Simple, readable code",
    text: "Clear structure, small components and predictable patterns.",
  },
  {
    index: "03",
    title: "Always learning",
    text: "Every project is a chance to explore a new idea or tool.",
  },
];

function About() {
  return (
    <>
      <title>{`${profile.name} | About`}</title>

      <div className="container-x">
        <PageHeader
          label="About me"
          title="Designing simple, thoughtful experiences."
          description={profile.about}
        />

        <section className="pb-16">
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((item) => (
              <div
                key={item.index}
                className="rounded-xl border border-white/10 bg-white/2 p-6"
              >
                <span className="text-xs font-medium text-primary">{item.index}</span>
                <h2 className="mt-4 text-lg font-medium tracking-tight">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-secondary">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <h2 className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-secondary">
            Skills &amp; tools
          </h2>

          <div className="grid gap-4 md:grid-cols-3">
            {skills.map((group) => (
              <div key={group.title} className="rounded-xl border border-white/10 p-6">
                <h3 className="font-medium">{group.title}</h3>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-white/4 px-3 py-1 text-xs text-secondary"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

export default About;