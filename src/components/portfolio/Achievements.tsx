import { Trophy, Award } from "lucide-react";
import { achievements } from "@/data/portfolio";

export function Achievements() {
  return (
    <section id="achievements" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-2xl mx-auto">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm">Achievements</p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold">
            Hackathons &amp; <span className="gradient-text">Competitions</span>
          </h2>
          <p className="mt-4 text-muted-foreground">Wins, finalist spots, and events I've helped lead.</p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((a, i) => (
            <div
              key={a.title}
              className="reveal relative glass rounded-3xl p-6 hover-lift overflow-hidden"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full gradient-bg opacity-20 blur-2xl" />
              <div className="flex items-start justify-between gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground shadow-glow">
                  <Trophy className="h-5 w-5" />
                </div>
                <span className="text-xs px-3 py-1 rounded-full glass text-primary font-semibold">{a.year}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{a.title}</h3>
              <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-primary font-semibold">
                <Award className="h-4 w-4" /> {a.badge}
              </span>
              <p className="mt-3 text-sm text-muted-foreground">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
