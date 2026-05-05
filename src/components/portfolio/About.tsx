import { Award, BookOpen, GraduationCap, Users } from "lucide-react";

export function About() {
  const journeyHighlights = [
    {
      title: "Academic Excellence",
      description: "9.06 CGPA in B.Tech CSE",
      icon: GraduationCap,
    },
    {
      title: "Problem Solver",
      description: "DSA & Java expertise",
      icon: Award,
    },
    {
      title: "Leadership",
      description: "Web team lead & club coordinator",
      icon: Users,
    },
    {
      title: "Continuous Learning",
      description: "Multiple certifications",
      icon: BookOpen,
    },
  ];

  const educationTimeline = [
    {
      degree: "B.Tech in Computer Science & Engineering",
      school: "Mohan Babu University",
      duration: "2023 - 2027",
      score: "CGPA: 9.06",
      status: "Current",
      statusClass: "bg-blue-500/15 text-blue-300 border-blue-500/30",
      dotClass: "bg-blue-400",
    },
    {
      degree: "Intermediate (12th)",
      school: "Akshara Sree Junior College",
      duration: "2021 - 2023",
      score: "90.5%",
      status: "Completed",
      statusClass: "bg-green-500/15 text-green-300 border-green-500/30",
      dotClass: "bg-emerald-400",
    },
    {
      degree: "SSC (10th)",
      school: "TGK RKD English Medium High School",
      duration: "2020 - 2021",
      score: "95.1%",
      status: "Completed",
      statusClass: "bg-green-500/15 text-green-300 border-green-500/30",
      dotClass: "bg-emerald-400",
    },
  ];

  return (
    <section id="about" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal text-center max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold">
            <span className="gradient-text-static">About Me</span>
          </h2>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            Passionate full-stack developer with a strong foundation in computer science, focused on
            building scalable and user-centric web solutions.
          </p>
        </div>

        <div className="mt-14 grid lg:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <h3 className="text-3xl font-bold">My Journey</h3>
            <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
              I am a passionate Computer Science student at Mohan Babu University with a CGPA of
              9.06, interested in full-stack development and building practical, real-world web
              applications using the MERN stack.
            </p>
            <p className="mt-5 text-muted-foreground text-lg leading-relaxed">
              I actively participate in hackathons and team-based projects, where I gain hands-on
              experience in collaboration and leadership. I am always eager to learn new
              technologies, stay updated with industry trends, and work on projects that create
              meaningful impact and real value.
            </p>

            <div className="mt-8 grid sm:grid-cols-2 gap-4">
              {journeyHighlights.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="glass rounded-2xl p-5 hover-lift">
                    <Icon className="h-5 w-5 text-primary" />
                    <h4 className="mt-3 font-semibold text-lg">{item.title}</h4>
                    <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="reveal">
            <h3 className="text-3xl font-bold">Education</h3>
            <div className="mt-6 relative">
              <div className="absolute left-3 top-2 bottom-2 w-px bg-primary/30" />
              <div className="space-y-6">
                {educationTimeline.map((item) => (
                  <div key={item.degree} className="pl-10 relative">
                    <span
                      className={`absolute left-0 top-8 h-6 w-6 rounded-full border-4 border-background ${item.dotClass}`}
                    />
                    <div className="glass rounded-2xl p-6 hover-lift">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div>
                          <h4 className="text-xl font-semibold">{item.degree}</h4>
                          <p className="mt-1 text-muted-foreground">{item.school}</p>
                        </div>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${item.statusClass}`}
                        >
                          {item.status}
                        </span>
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-3 text-muted-foreground">
                        <p>{item.duration}</p>
                        <p className="font-semibold text-primary">{item.score}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
