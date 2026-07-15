"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Terminal } from "lucide-react";

export function CtaSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleCopy = () => {
    navigator.clipboard.writeText("pip install budgetmind");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 lg:py-40 border-t border-foreground/10 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute h-px bg-foreground/10"
            style={{ top: `${16.66 * (i + 1)}%`, left: 0, right: 0 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 text-center">
        <div
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-8">
            <span className="w-8 h-px bg-foreground/30" />
            Open Source · Graduation Project
            <span className="w-8 h-px bg-foreground/30" />
          </span>

          <h2 className="text-[clamp(2.5rem,8vw,8rem)] font-display leading-[0.9] tracking-tight mb-10">
            Start routing
            <br />
            smarter today.
          </h2>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            BudgetMind is open source and free to use. Install the library, plug it into your LangGraph or AutoGen pipeline, and watch your LLM costs drop.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
            <Button
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
              onClick={() => document.getElementById("developers")?.scrollIntoView({ behavior: "smooth" })}
            >
              Read the docs
              <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
            </Button>
            <a
              href="https://github.com"
              className="inline-flex items-center gap-2 h-14 px-8 text-base rounded-full border border-foreground/20 hover:bg-foreground/5 transition-colors"
            >
              View on GitHub
            </a>
          </div>

          <button
            onClick={handleCopy}
            className="inline-flex items-center gap-4 bg-foreground/5 border border-foreground/10 px-6 py-4 rounded-2xl hover:bg-foreground/10 transition-colors group font-mono text-sm mx-auto"
          >
            <Terminal className="w-4 h-4 text-muted-foreground" />
            <span className="text-foreground/80">pip install budgetmind</span>
            <span className="text-xs text-muted-foreground ml-4 group-hover:text-foreground transition-colors">
              {copied ? "Copied!" : "Click to copy"}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
