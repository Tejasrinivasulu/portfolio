import { Github, Linkedin, Mail, Phone, MapPin, Heart, ArrowUp } from "lucide-react";
import { personal } from "@/data/portfolio";

const QUICK_LEFT = [
  { id: "home", label: "Home" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
  { id: "experience", label: "Experience" },
];

const QUICK_RIGHT = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Hackathons" },
];

export function Footer() {
  const go = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const goTop = () => {
    const el = document.getElementById("home");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="pt-12 pb-6 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-2 grid md:grid-cols-3 gap-10">
          <div>
            <h3 className="text-2xl font-bold text-primary">{personal.name}</h3>
            <p className="mt-2 text-sm text-muted-foreground max-w-sm">
              Full-stack developer passionate about creating innovative web solutions and building
              meaningful digital experiences.
            </p>
            <div className="mt-4 flex items-center gap-4 text-muted-foreground">
              <a aria-label="GitHub" href={personal.github} target="_blank" rel="noreferrer">
                <Github className="h-4 w-4 hover:text-primary transition" />
              </a>
              <a aria-label="LinkedIn" href={personal.linkedin} target="_blank" rel="noreferrer">
                <Linkedin className="h-4 w-4 hover:text-primary transition" />
              </a>
              <a aria-label="Email" href={`mailto:${personal.email}`}>
                <Mail className="h-4 w-4 hover:text-primary transition" />
              </a>
            </div>
          </div>

          <div>
            <p className="text-2xl font-bold">Quick Links</p>
            <div className="mt-3 grid grid-cols-2 gap-4 text-sm">
              <ul className="space-y-2">
                {QUICK_LEFT.map((q) => (
                  <li key={q.id}>
                    <button
                      onClick={() => go(q.id)}
                      className="text-muted-foreground hover:text-primary transition"
                    >
                      {q.label}
                    </button>
                  </li>
                ))}
              </ul>
              <ul className="space-y-2">
                {QUICK_RIGHT.map((q) => (
                  <li key={q.id}>
                    <button
                      onClick={() => go(q.id)}
                      className="text-muted-foreground hover:text-primary transition"
                    >
                      {q.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <p className="text-2xl font-bold">Contact Us</p>
            <ul className="mt-3 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-primary mt-0.5" />
                <span>
                  <p className="font-semibold">{personal.email}</p>
                  <p className="text-muted-foreground">Email</p>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-primary mt-0.5" />
                <span>
                  <p className="font-semibold">{personal.phone}</p>
                  <p className="text-muted-foreground">Phone</p>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-primary mt-0.5" />
                <span>
                  <p className="font-semibold">Tirupati, Andhra Pradesh, India</p>
                  <p className="text-muted-foreground">Location</p>
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 relative flex flex-col sm:flex-row items-center justify-center gap-3 pt-4">
          <p className="text-sm text-muted-foreground inline-flex items-center gap-1.5 text-center">
            Crafted with <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> by{" "}
            {personal.name}
            <span className="mx-1">© {new Date().getFullYear()}</span>
          </p>
          <button
            type="button"
            onClick={goTop}
            className="inline-flex items-center gap-2 rounded-xl bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 transition sm:absolute sm:right-0"
          >
            <ArrowUp className="h-4 w-4" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
