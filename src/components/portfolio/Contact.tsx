import { Mail, Phone, Linkedin, Github, Send, MapPin } from "lucide-react";
import { useState } from "react";
import { personal } from "@/data/portfolio";
import { toast } from "sonner";

export function Contact() {
  const [sending, setSending] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    try {
      const response = await fetch("https://formsubmit.co/ajax/tejaportfolio089@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          message,
          subject: `Portfolio Contact from ${name || "Visitor"}`,
          _captcha: "false",
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message.");
      }

      form.reset();
      toast.success("Message Sent Successfully!", {
        description: "Thank you for reaching out. I'll get back to you within 24 hours.",
      });
    } catch {
      toast.error("Message not sent", {
        description: "Please try again in a moment.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center reveal max-w-3xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold">
            Get <span className="gradient-text-static">In Touch</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            I'm always open to discussing new opportunities, collaborations, or just having a
            friendly chat about technology and development.
          </p>
        </div>

        <div className="mt-12 grid lg:grid-cols-[1fr_1fr] gap-6 items-start">
          <form
            onSubmit={onSubmit}
            className="reveal glass rounded-3xl p-6 sm:p-8 space-y-4 max-w-[520px] w-full justify-self-start lg:justify-self-end"
          >
            <h3 className="text-3xl font-bold">Send a Message</h3>
            <div>
              <label className="text-sm font-medium" htmlFor="name">
                Full Name *
              </label>
              <input
                id="name"
                name="name"
                required
                className="mt-1.5 w-full rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition"
                placeholder="Your full name"
              />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="email">
                Email Address *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                className="mt-1.5 w-full rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition"
                placeholder="your.email@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium" htmlFor="message">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={6}
                className="mt-1.5 w-full rounded-xl border border-border bg-background/70 px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition resize-none"
                placeholder="Tell me about your project or just say hello..."
              />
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

          <div className="reveal space-y-6 max-w-[520px] w-full justify-self-start">
            <div className="glass rounded-3xl p-6 sm:p-7">
              <h3 className="text-3xl font-bold">Contact Information</h3>
              <div className="mt-6 space-y-3">
                <a
                  href={`mailto:${personal.email}`}
                  className="rounded-2xl border border-border/60 bg-background/40 px-4 py-3 flex items-center gap-3"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span>
                    <p className="font-semibold">Email</p>
                    <p className="text-sm text-muted-foreground">{personal.email}</p>
                  </span>
                </a>
                <a
                  href={`tel:${personal.phone.replace(/\s/g, "")}`}
                  className="rounded-2xl border border-border/60 bg-background/40 px-4 py-3 flex items-center gap-3"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 text-white">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>
                    <p className="font-semibold">Phone</p>
                    <p className="text-sm text-muted-foreground">{personal.phone}</p>
                  </span>
                </a>
                <div className="rounded-2xl border border-border/60 bg-background/40 px-4 py-3 flex items-center gap-3">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-500 to-violet-500 text-white">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>
                    <p className="font-semibold">Location</p>
                    <p className="text-sm text-muted-foreground">Andhra Pradesh, India</p>
                  </span>
                </div>
              </div>
            </div>

            <div className="glass rounded-3xl p-6 sm:p-7">
              <h3 className="text-3xl font-bold">Connect With Me</h3>
              <div className="mt-6 grid grid-cols-3 gap-4 max-w-[380px] mx-auto">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-slate-500/80 hover:bg-slate-400/80 px-2 py-3.5 text-center text-white transition min-h-[90px] flex flex-col items-center justify-center"
                >
                  <Github className="h-5 w-5 mx-auto" />
                  <p className="mt-2 text-sm font-medium">GitHub</p>
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-xl bg-blue-500/90 hover:bg-blue-400/90 px-2 py-3.5 text-center text-white transition min-h-[90px] flex flex-col items-center justify-center"
                >
                  <Linkedin className="h-5 w-5 mx-auto" />
                  <p className="mt-2 text-sm font-medium">LinkedIn</p>
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="rounded-xl bg-rose-500/90 hover:bg-rose-400/90 px-2 py-3.5 text-center text-white transition min-h-[90px] flex flex-col items-center justify-center"
                >
                  <Mail className="h-5 w-5 mx-auto" />
                  <p className="mt-2 text-sm font-medium">Email</p>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
