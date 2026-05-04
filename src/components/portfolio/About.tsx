import { GraduationCap, MapPin, Calendar, Trophy } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        <div className="reveal">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm">About me</p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold">
            A passionate <span className="gradient-text">developer</span> &amp; leader.
          </h2>
          <p className="mt-6 text-muted-foreground leading-relaxed">
            I'm a Computer Science Engineering student at Mohan Babu University and a full stack developer
            who loves turning ideas into scalable, beautiful products. From frontend craftsmanship to backend
            architecture, I enjoy every layer of the stack.
          </p>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Beyond code, I lead student clubs, organize hackathons, and have competed at national-level
            events. I thrive in fast-moving teams and love mentoring fellow students.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {[
              { k: "6+", v: "Hackathons" },
              { k: "10+", v: "Projects" },
              { k: "500+", v: "Students Led" },
            ].map((s) => (
              <div key={s.v} className="glass rounded-2xl p-4 text-center hover-lift">
                <p className="text-2xl font-bold gradient-text">{s.k}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.v}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="reveal space-y-5">
          <div className="glass rounded-3xl p-6 hover-lift">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground shadow-glow shrink-0">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-wider text-primary font-semibold">Education</p>
                <h3 className="mt-1 text-xl font-bold">B.Tech in Computer Science</h3>
                <p className="text-muted-foreground">Mohan Babu University</p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> 2022 — 2026</span>
                  <span className="inline-flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" /> Tirupati, India</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass rounded-3xl p-6 hover-lift">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 place-items-center rounded-2xl gradient-bg text-primary-foreground shadow-glow shrink-0">
                <Trophy className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-wider text-primary font-semibold">Highlights</p>
                <h3 className="mt-1 text-xl font-bold">3rd Prize • NHETIS'25</h3>
                <p className="text-muted-foreground">₹10,000 + AWS Award • Top 60 of 250+ teams</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
