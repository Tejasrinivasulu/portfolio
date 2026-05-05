import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { projects } from "@/data/portfolio";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/projects/$projectId")({
  loader: ({ params }) => {
    const project = projects.find((p) => p.id === params.projectId);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.project.title ?? "Project"} — Boya Teja Srinivasulu` },
      { name: "description", content: loaderData?.project.description ?? "Project details" },
      { property: "og:title", content: loaderData?.project.title ?? "Project" },
      { property: "og:description", content: loaderData?.project.description ?? "" },
    ],
  }),
  component: ProjectDetail,
  notFoundComponent: () => (
    <main>
      <Navbar />
      <div className="pt-40 pb-24 text-center">
        <h1 className="text-4xl font-bold">Project not found</h1>
        <Link to="/projects" className="mt-6 inline-block text-primary font-semibold">
          Back to projects
        </Link>
      </div>
      <Footer />
    </main>
  ),
});

function ProjectDetail() {
  useReveal();
  const { project } = Route.useLoaderData();
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:gap-2.5 transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> All projects
          </Link>

          <div className="mt-8 reveal">
            <div className="aspect-[2/1] rounded-3xl gradient-bg shadow-glow grid place-items-center text-primary-foreground font-display text-7xl">
              {project.title.charAt(0)}
            </div>
            <h1 className="mt-8 text-4xl sm:text-5xl font-bold">{project.title}</h1>
            <p className="mt-4 text-lg text-muted-foreground">{project.longDescription}</p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs px-3 py-1.5 rounded-full bg-accent/60 text-accent-foreground"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 gradient-bg text-primary-foreground px-5 py-3 rounded-xl font-semibold shadow-glow hover-lift"
              >
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 glass px-5 py-3 rounded-xl font-semibold hover-lift"
              >
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
