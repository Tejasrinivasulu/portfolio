import { UserRound, CalendarDays, Sparkles } from "lucide-react";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal">
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="gradient-text-static">Experience &amp; Leadership</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            My leadership roles and technical contributions that have shaped my professional growth
          </p>
        </div>

        <div className="mt-14 relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-primary/30 md:-translate-x-1/2" />
          <div className="space-y-12">
            {experience.map((e, i) => (
              <div
                key={e.role + e.org}
                className="reveal relative grid grid-cols-1 md:grid-cols-2 md:gap-10"
              >
                <div
                  className={`pl-14 md:pl-0 ${
                    i % 2 === 0 ? "md:col-start-1 md:text-left" : "md:col-start-2 md:text-left"
                  }`}
                >
                  <article className="glass rounded-3xl p-7 md:p-8 hover-lift min-h-[320px]">
                    <div className="flex items-start gap-4">
                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl gradient-bg text-primary-foreground shadow-glow">
                        <UserRound className="h-5 w-5" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xl font-bold">{e.role}</h3>
                        <p className="mt-1 text-base text-primary font-semibold">{e.org}</p>
                        <p className="mt-2 inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <CalendarDays className="h-4 w-4" />
                          {e.period}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
                      {e.description}
                    </p>

                    {"achievements" in e && e.achievements && (
                      <div className="mt-6">
                        <h4 className="font-semibold text-base">Key Achievements:</h4>
                        <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                          {e.achievements.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {"tags" in e && e.tags && (
                      <div className="mt-6">
                        <h4 className="inline-flex items-center gap-2 font-semibold text-base">
                          <Sparkles className="h-4 w-4 text-primary" />
                          Tags:
                        </h4>
                        <div className="mt-3 flex flex-wrap gap-2.5">
                          {e.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-border/70 bg-muted/25 px-3 py-1 text-xs font-medium"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </article>
                </div>

                <span className="absolute left-4 md:left-1/2 top-10 h-4 w-4 rounded-full border-4 border-background bg-primary md:-translate-x-1/2" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
