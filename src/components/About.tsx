"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const tools = [
  { category: "Automation", items: "n8n, Make, Google Apps Script" },
  { category: "AI", items: "OpenAI API, Claude API" },
  { category: "Chatbots", items: "Voiceflow" },
  { category: "CRM", items: "GoHighLevel" },
  { category: "Ads", items: "Meta Ads, Google Ads" },
  { category: "Dev", items: "Next.js, Vercel, Airtable" },
];

const stats = [
  { value: "8+", label: "Years in digital" },
  { value: "50+", label: "Systems delivered" },
  { value: "15-20h", label: "Saved per client / week" },
  { value: "EN / ES", label: "Fully bilingual" },
];

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const narrativeRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const toolsRef = useRef<HTMLDivElement>(null);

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
        statsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: statsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: quoteRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        photoRef.current,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: photoRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        narrativeRef.current,
        { opacity: 0, x: 20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: narrativeRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        toolsRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: toolsRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 px-6 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="text-center mb-20">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-5">About</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight">
            The short version
            <br />
            of a long story
          </h2>
        </div>

        {/* Stats row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border/30 rounded-2xl overflow-hidden mb-20"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="bg-background p-8 text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-foreground mb-2">
                {stat.value}
              </div>
              <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          <div>
            {/* Photo */}
            <div ref={photoRef} className="mb-10">
              <div className="relative overflow-hidden rounded-2xl border border-border/50 glow">
                <img
                  src="/tomas.jpg"
                  alt="Tomas Socolsky"
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Pull quote */}
            <div ref={quoteRef}>
              <blockquote className="text-2xl md:text-3xl font-heading italic text-foreground leading-relaxed">
                &ldquo;Everything I sell, I&apos;ve tested on
                <span className="text-primary"> myself first.</span>&rdquo;
              </blockquote>
            </div>
          </div>

          <div
            ref={narrativeRef}
            className="space-y-5 text-muted-foreground leading-relaxed text-[15px]"
          >
            <p>
              Eight years ago I started managing social media for brands. One client became three,
              three became ten, and suddenly I was running an agency &mdash; TomerClicks &mdash; out of my
              apartment in Buenos Aires, juggling $50K/month in ad budgets with a team of me.
            </p>
            <p>
              The math didn&apos;t work. Ten clients, one person, and a content calendar that never ended.
              So I started automating everything I could: content pipelines, CRM workflows, reporting,
              social scheduling. First with scripts, then with n8n and AI APIs.
            </p>
            <p>
              Within a few months, I&apos;d saved myself 20+ hours a week. Same clients, same quality &mdash;
              I just wasn&apos;t drowning anymore. That&apos;s when other business owners started asking:
              &ldquo;Can you build that for me?&rdquo;
            </p>
            <p>
              Now that&apos;s what I do full-time. I build the systems I wish I&apos;d had from day one &mdash;
              and I build them for people who are exactly where I was: good at what they do,
              buried in the work around it.
            </p>
            <p className="text-foreground font-medium">
              Fully bilingual. Lived in Dublin for two years. IELTS 7.0. I build automations that work in English and Spanish, for businesses reaching US and LATAM markets.
            </p>
          </div>
        </div>

        {/* Tools */}
        <div
          ref={toolsRef}
          className="rounded-2xl border border-border/50 bg-card p-8 md:p-10"
        >
          <h3 className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-8">
            Tools & Platforms
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {tools.map((tool) => (
              <div key={tool.category}>
                <p className="text-sm font-medium text-foreground mb-1">{tool.category}</p>
                <p className="text-xs text-muted-foreground leading-relaxed">{tool.items}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
