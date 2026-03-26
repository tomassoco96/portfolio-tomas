"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mail, ArrowUpRight, Send } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const Contact = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    const form = e.currentTarget;
    const data = new FormData(form);
    try {
      const res = await fetch("https://formspree.io/f/xpzvqkrg", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => setSubmitted(false), 5000);
      }
    } catch {
      const name = data.get("name") as string;
      const email = data.get("email") as string;
      const message = data.get("message") as string;
      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.open(`mailto:tomassocolsky@gmail.com?subject=${subject}&body=${body}`, "_blank");
    }
    setSending(false);
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        formRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: 0.15,
          ease: "power2.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-5xl mx-auto">
        <div ref={contentRef} className="text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-5">Contact</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight mb-6">
            Tell me the one task
            <br />
            your team hates most.
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            I&apos;ll tell you if it can be automated &mdash; no pitch, no commitment. Just an honest answer.
          </p>
        </div>

        <div ref={formRef} className="grid lg:grid-cols-5 gap-8">
          {/* Left: form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="rounded-2xl border border-border/50 bg-card p-8 md:p-10 space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  What do you need?
                </label>
                <select
                  id="subject"
                  name="subject"
                  className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                >
                  <option value="automation">Workflow Automation</option>
                  <option value="chatbot">AI Chatbot</option>
                  <option value="content">Content Pipeline</option>
                  <option value="marketing">Marketing Automation</option>
                  <option value="other">Something else</option>
                </select>
              </div>

              <div>
                <label htmlFor="message" className="block text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  Tell me more
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="What's the one task your team spends too much time on?"
                  className="w-full bg-background border border-border/50 rounded-xl px-4 py-3 text-sm text-foreground placeholder-muted-foreground/50 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={sending}
                className="w-full flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity text-sm tracking-wide disabled:opacity-50"
              >
                {submitted ? (
                  "Message sent. I'll reply within 4 hours."
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Get a free automation audit
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right: contact cards + availability */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href="mailto:tomassocolsky@gmail.com"
              className="group rounded-2xl border border-border/50 bg-card px-6 py-5 flex items-center gap-4 hover:border-primary/30 transition-all duration-300"
            >
              <Mail className="w-5 h-5 text-primary flex-shrink-0" />
              <div className="text-left min-w-0">
                <p className="text-[11px] text-muted-foreground mb-0.5 tracking-wide">Email me directly</p>
                <p className="text-foreground text-sm font-medium truncate">tomassocolsky@gmail.com</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </a>

            <a
              href="https://www.linkedin.com/in/tomas-socolsky-358999140/"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl border border-border/50 bg-card px-6 py-5 flex items-center gap-4 hover:border-primary/30 transition-all duration-300"
            >
              <svg className="w-5 h-5 text-primary flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              <div className="text-left">
                <p className="text-[11px] text-muted-foreground mb-0.5 tracking-wide">LinkedIn</p>
                <p className="text-foreground text-sm font-medium">Connect with me</p>
              </div>
              <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
            </a>

            {/* Availability */}
            <div className="rounded-2xl border border-border/50 bg-card px-6 py-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs font-medium text-foreground">Currently accepting projects</span>
              </div>
              <p className="text-[13px] text-muted-foreground leading-relaxed">
                Average response time: under 4 hours. Based in Buenos Aires, working across US and LATAM time zones.
              </p>
            </div>

            {/* Quick stats */}
            <div className="rounded-2xl border border-border/50 bg-card px-6 py-5 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Typical project</p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Timeline</span>
                  <span className="text-foreground font-medium">5 to 14 days</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Starting at</span>
                  <span className="text-foreground font-medium">$95</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Languages</span>
                  <span className="text-foreground font-medium">EN / ES</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto mt-32 pt-8 border-t border-border/30 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[11px] text-muted-foreground tracking-wide">
          &copy; {new Date().getFullYear()} Tomas Socolsky. All rights reserved.
        </p>
        <p className="text-[11px] text-muted-foreground tracking-wide">
          Buenos Aires, Argentina
        </p>
      </div>
    </section>
  );
};

export default Contact;
