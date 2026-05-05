import { Layout, Server, Database, Code2, Wrench, Cloud } from "lucide-react";
import { skillCategories } from "@/data/portfolio";

const ICONS = { Layout, Server, Database, Code2, Wrench, Cloud } as const;
const ICON_COLORS = [
  "from-pink-500 to-rose-500",
  "from-indigo-500 to-blue-500",
  "from-cyan-500 to-teal-500",
  "from-orange-500 to-red-500",
  "from-emerald-500 to-green-500",
  "from-amber-500 to-yellow-500",
] as const;

export function Skills() {
  return (
    <section id="skills" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-2xl mx-auto">
          <h2 className="mt-2 text-5xl sm:text-6xl font-bold">
            <span className="gradient-text-static">Skills & Technologies</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tools, languages, and frameworks I use to bring ideas to life.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, i) => {
            const Icon = ICONS[cat.icon as keyof typeof ICONS];
            return (
              <div
                key={cat.title}
                className="reveal glass rounded-3xl p-6 hover-lift"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${
                      ICON_COLORS[i % ICON_COLORS.length]
                    } text-white shadow-glow`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-bold">{cat.title}</h3>
                </div>
                <div className="mt-5 space-y-2">
                  {cat.skills.map((s) => (
                    <div
                      key={s.name}
                      className="rounded-lg border border-border/60 bg-muted/20 px-3 py-2 text-sm font-medium"
                    >
                      {s.name}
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
