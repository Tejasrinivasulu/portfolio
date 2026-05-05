import { Award, ExternalLink } from "lucide-react";
import { certificates } from "@/data/portfolio";

export function Certificates() {
  const iconThemes = [
    "from-pink-500 to-rose-500",
    "from-indigo-500 to-blue-500",
    "from-cyan-500 to-teal-500",
    "from-orange-500 to-red-500",
    "from-emerald-500 to-green-500",
    "from-amber-500 to-yellow-500",
  ];

  return (
    <section id="certificates" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-2xl mx-auto">
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold">
            <span className="gradient-text-static">Certificates &amp; Achievements</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Certifications and milestone accomplishments that strengthen my technical journey.
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((c, i) => (
            <a
              key={c.title}
              href={c.url}
              target="_blank"
              rel="noreferrer"
              className="reveal group glass rounded-3xl p-6 hover-lift block relative overflow-hidden"
              style={{ transitionDelay: `${i * 50}ms` }}
            >
              <div className="absolute -bottom-12 -left-10 h-40 w-40 rounded-full gradient-bg opacity-20 blur-3xl" />
              <div
                className={`grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${iconThemes[i % iconThemes.length]} text-white shadow-glow`}
              >
                <Award className="h-5 w-5" />
              </div>
              <span className="mt-4 inline-flex rounded-full border border-primary/25 bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                {c.category}
              </span>
              <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{c.issuer}</p>
              <p className="mt-3 text-sm text-muted-foreground">{c.description}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:gap-2.5 transition-all">
                View Details <ExternalLink className="h-3.5 w-3.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
