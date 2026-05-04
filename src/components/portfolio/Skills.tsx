import { Layout, Server, Database, Code2, Wrench, Cloud } from "lucide-react";
import { skillCategories } from "@/data/portfolio";

const ICONS = { Layout, Server, Database, Code2, Wrench, Cloud } as const;

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-2xl mx-auto">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm">Skills</p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold">
            My <span className="gradient-text">tech stack</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tools, languages, and frameworks I use to bring ideas to life.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = ICONS[cat.icon as keyof typeof ICONS];
            return (
              <div key={cat.title} className="reveal glass rounded-3xl p-6 hover-lift" style={{ transitionDelay: `${i * 60}ms` }}>
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl gradient-bg text-primary-foreground shadow-glow">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{cat.title}</h3>
                </div>
                <div className="mt-5 space-y-3">
                  {cat.skills.map((s) => (
                    <div key={s.name}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-muted-foreground text-xs">{s.level}%</span>
                      </div>
                      <div className="mt-1.5 h-2 w-full rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full gradient-bg rounded-full"
                          style={{ width: `${s.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
