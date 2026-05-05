import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/portfolio/Navbar";
import { Footer } from "@/components/portfolio/Footer";
import { Projects } from "@/components/portfolio/Projects";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/projects/")({
  head: () => ({
    meta: [
      { title: "All Projects — Boya Teja Srinivasulu" },
      {
        name: "description",
        content:
          "Browse all projects built by Boya Teja Srinivasulu — full stack web, ML, and hackathon work.",
      },
      { property: "og:title", content: "All Projects — Boya Teja Srinivasulu" },
      { property: "og:description", content: "A complete catalogue of projects." },
    ],
  }),
  component: AllProjects,
});

function AllProjects() {
  useReveal();
  return (
    <main>
      <Navbar />
      <section className="pt-32 pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:gap-2.5 transition-all"
          >
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
        </div>
      </section>
      <Projects />
      <Footer />
    </main>
  );
}
