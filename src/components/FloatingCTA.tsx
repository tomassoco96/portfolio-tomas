"use client";

import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

export default function FloatingCTA() {
  const [visible, setVisible] = useState(false);
  const [tooltip, setTooltip] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Hide tooltip after 5 seconds
    const timer = setTimeout(() => setTooltip(false), 8000);

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(timer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-end gap-3">
      {/* Tooltip bubble */}
      {tooltip && (
        <div className="relative bg-card border border-border/50 rounded-2xl rounded-br-md px-4 py-3 shadow-2xl max-w-[200px] animate-fade-in">
          <button
            onClick={() => setTooltip(false)}
            className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-background border border-border/50 flex items-center justify-center"
            aria-label="Dismiss"
          >
            <X className="w-3 h-3 text-muted-foreground" />
          </button>
          <p className="text-xs text-foreground leading-relaxed">
            Got a workflow to automate? Let&apos;s talk about it.
          </p>
        </div>
      )}

      {/* Floating button */}
      <a
        href="#contact"
        onClick={() => setTooltip(false)}
        className="group flex items-center justify-center w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:scale-105 transition-transform duration-200"
        aria-label="Contact me"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </div>
  );
}
