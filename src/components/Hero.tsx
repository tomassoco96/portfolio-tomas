"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const floatingImages = [
  { src: "/mosaic/mosaic-1.jpg", alt: "AI workflow automation dashboard", className: "top-[2%] left-[2%] w-[140px] h-[180px]", delay: 0, duration: 6, speed: -0.15 },
  { src: "/mosaic/mosaic-2.jpg", alt: "E-commerce chatbot conversation", className: "top-[8%] right-[5%] w-[200px] h-[150px]", delay: 0.3, duration: 7, speed: -0.25 },
  { src: "/mosaic/mosaic-3.jpg", alt: "Content pipeline analytics", className: "top-[25%] left-[8%] w-[130px] h-[130px]", delay: 0.6, duration: 5.5, speed: -0.1 },
  { src: "/mosaic/mosaic-4.jpg", alt: "CRM automation workflow", className: "bottom-[25%] right-[3%] w-[180px] h-[140px]", delay: 0.2, duration: 6.5, speed: 0.2 },
  { src: "/mosaic/mosaic-5.jpg", alt: "Marketing automation results", className: "bottom-[8%] left-[5%] w-[130px] h-[170px]", delay: 0.5, duration: 7.5, speed: 0.3 },
  { src: "/mosaic/mosaic-6.jpg", alt: "n8n workflow builder", className: "top-[5%] left-[35%] w-[120px] h-[120px]", delay: 0.8, duration: 5, speed: -0.3 },
  { src: "/mosaic/mosaic-7.jpg", alt: "Client project delivery", className: "bottom-[15%] right-[25%] w-[170px] h-[130px]", delay: 0.4, duration: 6.8, speed: 0.15 },
  { src: "/mosaic/mosaic-8.jpg", alt: "AI-powered business system", className: "top-[15%] right-[28%] w-[120px] h-[160px]", delay: 0.7, duration: 5.8, speed: -0.2 },
];

const Hero = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const badgeRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Animate floating images in
      imageRefs.current.forEach((el, i) => {
        if (!el) return;
        const img = floatingImages[i];

        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.8 },
          {
            opacity: 1,
            scale: 1,
            delay: 0.3 + img.delay,
            duration: 0.8,
            ease: "power2.out",
          }
        );

        // Parallax on scroll
        gsap.to(el, {
          y: img.speed * 800,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      // Badge
      gsap.fromTo(
        badgeRef.current,
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, delay: 0.6, duration: 0.6, ease: "power2.out" }
      );

      // Headline
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, delay: 0.8, duration: 0.8, ease: "power2.out" }
      );

      // Subtitle
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, delay: 1, duration: 0.8, ease: "power2.out" }
      );

      // CTA buttons
      gsap.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, delay: 1.2, duration: 0.8, ease: "power2.out" }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20"
    >
      {/* Floating parallax images */}
      {floatingImages.map((img, i) => (
        <div
          key={i}
          ref={(el) => { imageRefs.current[i] = el; }}
          className={`absolute ${img.className} hidden md:block`}
          style={{ opacity: 0 }}
        >
          <img
            src={img.src}
            alt={img.alt}
            className="w-full h-full object-cover rounded-xl shadow-2xl animate-float-bob"
            style={{ animationDuration: `${img.duration}s`, animationDelay: `${img.delay}s` }}
            loading="lazy"
          />
        </div>
      ))}

      {/* Radial gradient overlay for text readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--background))_20%,_transparent_70%)] z-[1]" />

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div ref={badgeRef} className="mb-8" style={{ opacity: 0 }}>
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-xs text-muted-foreground tracking-wide">
            AI Automation Specialist
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          </span>
        </div>

        <h1
          ref={headlineRef}
          className="font-heading text-5xl md:text-7xl lg:text-[5.5rem] font-bold leading-[1.05] tracking-tight text-foreground mb-8"
          style={{ opacity: 0 }}
        >
          I automated my
          <br />
          own agency.
          <br />
          <span className="text-gradient-accent">Now I&apos;ll build yours.</span>
        </h1>

        <p
          ref={subtitleRef}
          className="max-w-xl mx-auto text-muted-foreground text-lg leading-relaxed mb-10"
          style={{ opacity: 0 }}
        >
          I build AI workflows, chatbots, and content engines that save businesses 15 to 20 hours a week. Not templates. Systems I tested on my own clients first.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-4 justify-center" style={{ opacity: 0 }}>
          <a
            href="#contact"
            className="px-8 py-4 rounded-full bg-foreground text-background font-medium hover:opacity-90 transition-opacity text-sm tracking-wide"
          >
            Tell me what&apos;s eating your time
          </a>
          <a
            href="#cases"
            className="px-8 py-4 rounded-full border border-border text-foreground font-medium hover:bg-secondary transition-colors text-sm tracking-wide"
          >
            See the results
          </a>
        </div>

        {/* Social proof */}
        <div className="mt-16 pt-8 border-t border-border/30">
          <p className="text-xs text-muted-foreground tracking-wide mb-6 uppercase text-center">Trusted by 50+ businesses in e-commerce, real estate, and marketing</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { value: "8+", label: "Years in digital" },
              { value: "50+", label: "Systems delivered" },
              { value: "15-20h", label: "Saved / client / week" },
              { value: "EN / ES", label: "Fully bilingual" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-heading font-bold text-foreground">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
