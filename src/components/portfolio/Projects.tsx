import { Link } from "@tanstack/react-router";
import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { projects } from "@/data/portfolio";

export function Projects({ limit }: { limit?: number }) {
  const items = limit ? projects.slice(0, limit) : projects;
  return (
    <section id="projects" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-5xl sm:text-6xl font-bold">
            <span className="gradient-text-static">Projects</span>
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((p, i) => (
            <article
              key={p.id}
              className="reveal group glass rounded-3xl p-6 hover-lift flex flex-col"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="aspect-video rounded-2xl gradient-bg shadow-glow mb-5 grid place-items-center px-4 text-center text-primary-foreground font-display text-xl sm:text-2xl">
                {p.title}
              </div>
              <h3 className="text-xl font-bold text-center">{p.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2.5 py-1 rounded-full bg-accent/60 text-accent-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between">
                <Link
                  to="/projects/$projectId"
                  params={{ projectId: p.id }}
                  className="text-sm font-semibold text-primary inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Details <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <div className="flex items-center gap-2">
                  <a
                    href={p.demo}
                    aria-label="Live demo"
                    className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent transition"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={p.github}
                    aria-label="GitHub"
                    className="grid h-9 w-9 place-items-center rounded-lg hover:bg-accent transition"
                  >
                    <Github className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {limit && (
          <div className="mt-12 text-center reveal">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 gradient-bg text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-glow hover-lift"
            >
              View All Projects <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
