import { Download, Github, Linkedin, ArrowDown } from "lucide-react";
import profile from "@/assets/profile.jpg";
import { personal } from "@/data/portfolio";

export function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal">
          <span className="inline-flex items-center gap-2 glass px-3 py-1.5 rounded-full text-xs font-medium text-primary">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
            Available for opportunities
          </span>
          <h1 className="mt-6 text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05]">
            Hi, I'm <span className="gradient-text">{personal.name.split(" ")[0]}</span>
            <br />
            <span className="text-foreground/90">{personal.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="mt-5 text-xl sm:text-2xl font-display text-primary">{personal.title}</p>
          <p className="mt-4 max-w-xl text-base sm:text-lg text-muted-foreground">
            {personal.tagline} I love crafting elegant interfaces, robust backends, and shipping ideas that matter.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={personal.resumeUrl}
              className="group inline-flex items-center gap-2 gradient-bg text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-glow hover-lift"
            >
              <Download className="h-4 w-4" />
              View Resume
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="grid h-12 w-12 place-items-center glass rounded-xl hover-lift text-primary"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="grid h-12 w-12 place-items-center glass rounded-xl hover-lift text-primary"
            >
              <Github className="h-5 w-5" />
            </a>
          </div>

          <div className="mt-10 hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <ArrowDown className="h-4 w-4 animate-bounce" />
            Scroll to explore
          </div>
        </div>

        <div className="relative reveal flex justify-center">
          <div className="relative">
            <div className="absolute -inset-6 rounded-full gradient-bg opacity-70 blur-2xl animate-float" />
            <div className="relative p-1.5 rounded-full gradient-bg animate-spin-slow shadow-glow">
              <div className="rounded-full bg-background p-2">
                <img
                  src={profile}
                  alt={personal.name}
                  width={420}
                  height={420}
                  className="h-72 w-72 sm:h-96 sm:w-96 rounded-full object-cover"
                />
              </div>
            </div>
            <div className="absolute -bottom-4 -right-2 glass rounded-2xl px-4 py-3 shadow-card animate-float">
              <p className="text-xs text-muted-foreground">Currently</p>
              <p className="text-sm font-semibold">B.Tech CSE • MBU</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
