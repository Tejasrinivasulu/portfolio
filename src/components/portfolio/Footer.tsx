import { Github, Linkedin, Mail, Heart } from "lucide-react";
import { personal } from "@/data/portfolio";

const QUICK = ["home", "about", "skills", "projects", "experience", "contact"];

export function Footer() {
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <footer className="pt-12 pb-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-3xl p-8 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold gradient-text">{personal.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground">{personal.title} • Crafting modern web experiences.</p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Quick links</p>
            <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
              {QUICK.map((q) => (
                <li key={q}>
                  <button onClick={() => go(q)} className="capitalize text-muted-foreground hover:text-primary transition">{q}</button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Connect</p>
            <div className="mt-3 flex gap-3">
              <a aria-label="LinkedIn" href={personal.linkedin} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-xl glass hover-lift text-primary"><Linkedin className="h-4 w-4" /></a>
              <a aria-label="GitHub" href={personal.github} target="_blank" rel="noreferrer" className="grid h-10 w-10 place-items-center rounded-xl glass hover-lift text-primary"><Github className="h-4 w-4" /></a>
              <a aria-label="Email" href={`mailto:${personal.email}`} className="grid h-10 w-10 place-items-center rounded-xl glass hover-lift text-primary"><Mail className="h-4 w-4" /></a>
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-sm text-muted-foreground inline-flex items-center gap-1.5 w-full justify-center">
          © {new Date().getFullYear()} {personal.name}. Made with <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> in India.
        </p>
      </div>
    </footer>
  );
}
