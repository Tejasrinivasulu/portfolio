import { Trophy, Award, CalendarDays } from "lucide-react";
import { achievements } from "@/data/portfolio";

export function Achievements() {
  const iconThemes = [
    "from-pink-500 to-rose-500",
    "from-indigo-500 to-blue-500",
    "from-cyan-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-emerald-500 to-green-500",
    "from-amber-500 to-yellow-500",
  ];

  return (
    <section id="achievements" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-2xl mx-auto">
          <h2 className="mt-2 inline-flex items-center gap-2 text-4xl sm:text-5xl font-bold">
            <Trophy className="h-8 w-8 text-primary" />
            <span className="gradient-text-static">Hackathons &amp; Competitions</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Competitive achievements and leadership roles in technical events
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className="reveal relative glass rounded-2xl p-6 hover-lift overflow-hidden border border-white/10"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-primary/10 blur-2xl" />
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br ${iconThemes[i % iconThemes.length]} text-white shadow-glow`}
                >
                  {a.category === "Competition" ? (
                    <Trophy className="h-4 w-4" />
                  ) : (
                    <Award className="h-4 w-4" />
                  )}
                </div>
                <span className="text-xs px-3 py-1 rounded-full border border-primary/25 bg-primary/10 text-primary font-semibold">
                  {a.category}
                </span>
              </div>
              <h3 className="mt-5 text-3xl/none font-bold sm:text-2xl">{a.title}</h3>
              <p className="mt-2 text-[22px] text-primary font-semibold sm:text-xl">
                {a.organization}
              </p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-amber-300 font-semibold text-2xl sm:text-xl">
                  {a.badge}
                </span>
                <span className="inline-flex items-center gap-1 text-sm text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {a.year}
                </span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
