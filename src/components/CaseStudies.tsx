"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { caseStudies } from "@/data/caseStudies";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const taglines = [
  "From 15 posts/month to 62. Content cost dropped 93%.",
  "83% of customer inquiries resolved automatically.",
  "Agents got 12 hours back. Every week.",
  "Same team. 75% more clients. Zero new hires.",
  "Trial bookings nearly tripled. In both languages.",
];

const tabLabels = ["BellaVita", "UrbanGear", "Peak", "Nexa", "FlowFit"];

const CaseStudies = () => {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleTabChange = useCallback(
    (i: number) => {
      if (i === active) return;
      setVisible(false);
      setTimeout(() => {
        setActive(i);
        setVisible(true);
      }, 200);
    },
    [active]
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Animate card on tab change
  useEffect(() => {
    if (!cardRef.current || !visible) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
    );
  }, [active, visible]);

  const c = caseStudies[active];

  return (
    <section id="cases" ref={sectionRef} className="py-32 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-5">Case Studies</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Real numbers from
            <br />
            real businesses
          </h2>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-12 justify-center flex-wrap">
          {tabLabels.map((label, i) => (
            <button
              key={label}
              onClick={() => handleTabChange(i)}
              className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                active === i
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div ref={contentRef}>
          <div
            ref={cardRef}
            className="rounded-2xl border border-border/50 bg-card p-8 md:p-12"
            style={{
              opacity: visible ? 1 : 0,
              transition: "opacity 0.2s ease",
            }}
          >
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="text-[11px] px-3 py-1 rounded-full bg-primary/10 text-primary tracking-wide">{c.type}</span>
              <span className="text-[11px] px-3 py-1 rounded-full bg-secondary text-muted-foreground">{c.industry} / {c.location}</span>
              <span className="text-[11px] px-3 py-1 rounded-full bg-secondary text-muted-foreground">Delivered in {c.timeline}</span>
            </div>

            <h3 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-2">{c.client}</h3>
            <p className="text-muted-foreground text-lg mb-10">{taglines[active]}</p>

            <div className="grid md:grid-cols-2 gap-10 mb-10">
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">The Problem</h4>
                <p className="text-secondary-foreground leading-relaxed text-sm">{c.problem}</p>
              </div>
              <div>
                <h4 className="text-[11px] uppercase tracking-[0.25em] text-muted-foreground mb-3">The Solution</h4>
                <p className="text-secondary-foreground leading-relaxed text-sm">{c.solution}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-10">
              {c.stack.map((s) => (
                <span key={s} className="text-[11px] px-3 py-1.5 rounded-lg border border-border/50 text-muted-foreground">{s}</span>
              ))}
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
              {c.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-border/30 bg-background p-5">
                  <p className="text-[11px] text-muted-foreground mb-3 tracking-wide">{m.label}</p>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-xs text-muted-foreground line-through">{m.before}</span>
                    <span className="text-xl font-heading font-bold text-foreground">{m.after}</span>
                  </div>
                  <span className="text-sm font-semibold text-primary">{m.improvement}</span>
                </div>
              ))}
            </div>

            <div className="border-l-2 border-primary/30 pl-6">
              <p className="text-secondary-foreground italic mb-3">&ldquo;{c.testimonial.text}&rdquo;</p>
              <p className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">{c.testimonial.author}</span> &mdash; {c.testimonial.role}
              </p>
            </div>
            {/* CTA */}
            <div className="mt-10 pt-8 border-t border-border/30 text-center">
              <a href="#contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity text-sm tracking-wide">
                Want results like these? Get a free audit
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
