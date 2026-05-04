import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm">Experience</p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold">
            Roles &amp; <span className="gradient-text">leadership</span>
          </h2>
        </div>

        <div className="mt-14 relative">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 gradient-bg rounded-full -translate-x-1/2" />
          <div className="space-y-10">
            {experience.map((e, i) => (
              <div
                key={e.role + e.org}
                className={`reveal relative grid sm:grid-cols-2 gap-6 ${i % 2 === 0 ? "" : "sm:[direction:rtl]"}`}
              >
                <div className={`pl-12 sm:pl-0 ${i % 2 === 0 ? "sm:pr-12 sm:text-right" : "sm:pl-12 sm:[direction:ltr]"}`}>
                  <div className="glass rounded-3xl p-6 hover-lift">
                    <p className="text-xs uppercase tracking-wider text-primary font-semibold">{e.period}</p>
                    <h3 className="mt-1 text-xl font-bold">{e.role}</h3>
                    <p className="text-primary">{e.org}</p>
                    <p className="mt-3 text-sm text-muted-foreground">{e.description}</p>
                  </div>
                </div>
                <div className="absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 grid h-9 w-9 place-items-center rounded-full gradient-bg text-primary-foreground shadow-glow">
                  <Briefcase className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
