"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Send } from "lucide-react";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface Message {
  role: "bot" | "user";
  text: string;
}

const botResponses: Record<string, string> = {
  shipping:
    "We offer free standard shipping on all orders over $50. Standard delivery takes 3-5 business days. Express shipping (1-2 days) is available for $12.99. Would you like to know about international shipping?",
  returns:
    "Our return policy allows returns within 30 days of purchase. Items must be unworn with original tags attached. We provide a prepaid return label \u2014 just start the process in your account under 'My Orders'. Need help starting a return?",
  sizing:
    "Our sizing guide is available on every product page. Generally, we recommend going one size up for a relaxed fit. For sneakers, we suggest ordering your regular size \u2014 they run true to size. Want me to help you find your size for a specific product?",
  track:
    "I can help you track your order! Please share your order number (starts with #UG-) and I'll pull up the real-time status from our shipping system. You can also check it anytime at urbangear.com/track.",
  hours:
    "Our customer service team is available Monday-Friday 9am-6pm EST. But I'm here 24/7 to help with most questions! If I can't solve something, I'll make sure the team gets back to you first thing next business day.",
  recommend:
    "Based on our most popular items this week, I'd recommend checking out the Air Max Pulse collection \u2014 they're trending right now. For streetwear, the Oversized Essentials hoodie is our #1 seller. Would you like me to suggest items based on your style preference?",
  discount:
    "Great timing! We're currently running a 15% off promotion for new customers. Use code WELCOME15 at checkout. We also have a loyalty program where you earn points on every purchase. Want to hear more about it?",
  default:
    "I'd be happy to help with that! I can assist with product information, sizing, shipping, returns, order tracking, and personalized recommendations. What would you like to know more about?",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (
    lower.includes("ship") ||
    lower.includes("delivery") ||
    lower.includes("deliver")
  )
    return botResponses.shipping;
  if (
    lower.includes("return") ||
    lower.includes("refund") ||
    lower.includes("exchange")
  )
    return botResponses.returns;
  if (
    lower.includes("size") ||
    lower.includes("sizing") ||
    lower.includes("fit")
  )
    return botResponses.sizing;
  if (
    lower.includes("track") ||
    lower.includes("order") ||
    lower.includes("where")
  )
    return botResponses.track;
  if (
    lower.includes("hour") ||
    lower.includes("open") ||
    lower.includes("available") ||
    lower.includes("support")
  )
    return botResponses.hours;
  if (
    lower.includes("recommend") ||
    lower.includes("suggest") ||
    lower.includes("popular") ||
    lower.includes("best")
  )
    return botResponses.recommend;
  if (
    lower.includes("discount") ||
    lower.includes("coupon") ||
    lower.includes("sale") ||
    lower.includes("promo")
  )
    return botResponses.discount;
  return botResponses.default;
}

const quickActions = [
  "Shipping info",
  "Track my order",
  "Size guide",
  "Return policy",
  "Recommendations",
];

export default function ChatbotDemo() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hey! Welcome to UrbanGear. I'm your AI shopping assistant. I can help with product info, sizing, shipping, order tracking, and recommendations. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        leftRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        rightRef.current,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            toggleActions: "play none none none",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const response = getResponse(text);
      setMessages((prev) => [...prev, { role: "bot", text: response }]);
      setTyping(false);
    }, 800 + Math.random() * 700);
  };

  return (
    <section
      id="demo"
      ref={sectionRef}
      className="py-32 px-6 relative"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-px bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-5">Live Demo</p>
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground leading-tight">
            See what an AI chatbot feels like
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left - context */}
          <div ref={leftRef} className="lg:col-span-5" style={{ opacity: 0 }}>
            <p className="text-sm md:text-[15px] text-muted-foreground leading-relaxed mb-6">
              This is a working demo of the kind of chatbot I build for
              e-commerce clients. Try asking about shipping, sizing, returns, or
              product recommendations.
            </p>
            <p className="text-sm text-muted-foreground/60 leading-relaxed">
              In production, these connect to real AI models (GPT-4o, Claude) and
              your actual business data for dynamic, context-aware responses.
              This demo uses pattern matching to give you the feel.
            </p>

            {/* Feature list */}
            <div className="mt-8 space-y-3">
              {[
                "Answers 80%+ of customer questions automatically",
                "Works 24/7, even while your team sleeps",
                "Sounds like your brand, not a generic robot",
                "Hands off to humans when it needs to",
              ].map((feature) => (
                <div
                  key={feature}
                  className="flex items-center gap-3 text-sm text-muted-foreground"
                >
                  <div className="w-1 h-1 rounded-full bg-primary flex-shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
          </div>

          {/* Right - chat widget */}
          <div ref={rightRef} className="lg:col-span-7" style={{ opacity: 0 }}>
            <div className="max-w-md mx-auto lg:ml-auto lg:mr-0">
              {/* Chat window */}
              <div className="overflow-hidden border border-border/50 bg-card rounded-2xl glass glow">

                {/* Header */}
                <div className="flex items-center gap-3 px-5 py-3.5 bg-secondary/50 border-b border-border/50">
                  <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center border border-border/50">
                    <span className="font-mono text-[10px] font-medium text-muted-foreground tracking-wider">
                      UG
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-foreground">
                      UrbanGear Assistant
                    </div>
                    <div className="text-[11px] text-muted-foreground flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                      Online now
                    </div>
                  </div>
                  <div className="font-mono text-[10px] px-2.5 py-1 border border-border/50 text-muted-foreground uppercase tracking-widest rounded-md">
                    Demo
                  </div>
                </div>

                {/* Messages area */}
                <div className="h-80 overflow-y-auto p-4 space-y-3 bg-background chatbot-window">
                  {messages.map((m, i) => (
                    <div
                      key={i}
                      className={`flex ${
                        m.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] px-4 py-2.5 text-sm leading-relaxed rounded-xl ${
                          m.role === "user"
                            ? "bg-primary/15 text-foreground"
                            : "bg-card text-foreground border border-border/30"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}
                  {typing && (
                    <div className="flex justify-start">
                      <div className="bg-card border border-border/30 rounded-xl px-4 py-3">
                        <div className="flex gap-1.5">
                          <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
                          <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
                          <span className="typing-dot w-2 h-2 rounded-full bg-muted-foreground" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={endRef} />
                </div>

                {/* Quick actions */}
                <div className="px-4 py-2.5 border-t border-border/50 bg-card/50 flex gap-2 overflow-x-auto">
                  {quickActions.map((q) => (
                    <button
                      key={q}
                      onClick={() => send(q)}
                      className="flex-shrink-0 text-[11px] px-3 py-1.5 rounded-full border border-border/50 text-muted-foreground hover:text-foreground hover:border-primary/30 transition-all duration-200"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                {/* Input */}
                <div className="px-4 py-3 border-t border-border/50 bg-card/50">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      send(input);
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      placeholder="Type a message..."
                      className="flex-1 bg-background border border-border/50 px-3.5 py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:border-primary/40 transition-colors rounded-lg"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-2.5 bg-primary/15 hover:bg-primary/25 text-primary transition-colors duration-300 rounded-lg"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              </div>
            <div className="mt-8 text-center lg:text-right">
              <a href="#contact" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-foreground transition-colors">
                Like what you see? I can build one for your business in 5 days
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </a>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
