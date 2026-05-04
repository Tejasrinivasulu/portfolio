import { Mail, Phone, Linkedin, Github, Send } from "lucide-react";
import { useState } from "react";
import { personal } from "@/data/portfolio";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      (e.target as HTMLFormElement).reset();
      toast.success("Thanks! I'll get back to you soon.");
    }, 700);
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-10">
        <div className="reveal">
          <p className="text-primary font-semibold uppercase tracking-wider text-sm">Contact</p>
          <h2 className="mt-2 text-4xl sm:text-5xl font-bold">
            Let's <span className="gradient-text">build</span> together.
          </h2>
          <p className="mt-4 text-muted-foreground max-w-md">
            Have a project, role, or collaboration in mind? Drop a message — I usually reply within 24 hours.
          </p>

          <ul className="mt-8 space-y-3">
            <a href={`mailto:${personal.email}`} className="glass rounded-2xl px-4 py-3 hover-lift flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-primary-foreground"><Mail className="h-4 w-4" /></span>
              <span><p className="text-xs text-muted-foreground">Email</p><p className="font-medium">{personal.email}</p></span>
            </a>
            <a href={`tel:${personal.phone.replace(/\s/g, "")}`} className="glass rounded-2xl px-4 py-3 hover-lift flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl gradient-bg text-primary-foreground"><Phone className="h-4 w-4" /></span>
              <span><p className="text-xs text-muted-foreground">Phone</p><p className="font-medium">{personal.phone}</p></span>
            </a>
            <div className="flex gap-3">
              <a href={personal.linkedin} target="_blank" rel="noreferrer" className="grid h-12 w-12 place-items-center glass rounded-2xl hover-lift text-primary"><Linkedin className="h-5 w-5" /></a>
              <a href={personal.github} target="_blank" rel="noreferrer" className="grid h-12 w-12 place-items-center glass rounded-2xl hover-lift text-primary"><Github className="h-5 w-5" /></a>
            </div>
          </ul>
        </div>

        <form onSubmit={onSubmit} className="reveal glass rounded-3xl p-6 sm:p-8 space-y-4">
          <div>
            <label className="text-sm font-medium" htmlFor="name">Name</label>
            <input id="name" required className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition" placeholder="Your name" />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="email">Email</label>
            <input id="email" type="email" required className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition" placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium" htmlFor="message">Message</label>
            <textarea id="message" required rows={5} className="mt-1.5 w-full rounded-xl border border-border bg-background/60 px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition resize-none" placeholder="Tell me about your project..." />
          </div>
          <button
            type="submit"
            disabled={sending}
            className="w-full inline-flex items-center justify-center gap-2 gradient-bg text-primary-foreground px-6 py-3 rounded-xl font-semibold shadow-glow hover-lift disabled:opacity-70"
          >
            <Send className="h-4 w-4" />
            {sending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
}
