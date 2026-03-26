"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, MessageSquare, FileText, BarChart3 } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    num: "01",
    icon: Cpu,
    title: "AI Workflow Automation",
    desc: "You know that thing your team does every day that makes everyone sigh? The spreadsheet updating, the data copying, the manual reporting \u2014 I build n8n workflows that handle it while you sleep. Open-source, self-hosted, no monthly Zapier bills.",
    price: "From $95",
  },
  {
    num: "02",
    icon: MessageSquare,
    title: "AI Chatbots",
    desc: "Your customers have questions at 2 AM. Your team doesn\u2019t work at 2 AM. I build chatbots trained on YOUR data \u2014 your products, your policies, your tone of voice \u2014 that handle 80%+ of inquiries without sounding like a robot.",
    price: "From $125",
  },
  {
    num: "03",
    icon: FileText,
    title: "Content Pipelines",
    desc: "I used to produce 30-60 posts per month per client at my agency. By hand. Then I built a system that does it in a fraction of the time. Now I build that same system for you: AI generates, you approve, it publishes. Across 5+ platforms.",
    price: "From $150",
  },
  {
    num: "04",
    icon: BarChart3,
    title: "Marketing Automation",
    desc: "I\u2019ve managed $50K/month in combined ad spend. The secret? Half the work was automated \u2014 reporting, alerts, lead nurturing, CRM updates. I build the backend that makes your marketing machine actually run like one.",
    price: "From $200",
  },
];

const Services = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      const cards = gridRef.current?.querySelectorAll(".service-card");
      if (cards) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: gridRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-32 px-6 relative">
      {/* Subtle top border */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="text-center mb-20">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-5">Services</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight">
            Four ways I take
            <br />
            work off your plate
          </h2>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-2 gap-px bg-border/30 rounded-2xl overflow-hidden">
          {services.map((service) => (
            <div
              key={service.num}
              className="service-card group bg-background p-8 md:p-10 hover:bg-card transition-colors duration-500 relative"
            >
              <div className="flex items-start justify-between mb-8">
                <span className="text-[11px] text-muted-foreground font-mono tracking-wider">{service.num}</span>
                <service.icon className="w-5 h-5 text-muted-foreground/40 group-hover:text-primary transition-colors duration-500" />
              </div>

              <h3 className="font-heading text-xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>

              <p className="text-muted-foreground leading-relaxed text-sm mb-8">
                {service.desc}
              </p>

              <span className="text-primary font-heading font-semibold text-lg">
                {service.price}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
