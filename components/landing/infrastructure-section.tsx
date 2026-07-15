"use client";

import { useEffect, useRef, useState } from "react";

const tiers = [
  {
    tier: "Frontier",
    models: ["GPT-4o", "Claude Sonnet"],
    use: "Complex reasoning, long-context synthesis, multi-step code generation",
    cost: "High",
    costLevel: 3,
    latency: "2–8s",
    accuracy: "98%",
  },
  {
    tier: "Mid-Tier",
    models: ["GPT-4o-mini", "Claude Haiku"],
    use: "Summarization, classification, moderate-difficulty code tasks",
    cost: "Medium",
    costLevel: 2,
    latency: "0.5–2s",
    accuracy: "91%",
  },
  {
    tier: "Local",
    models: ["Llama 3", "Mistral", "Phi-3"],
    use: "Simple transformations, templated outputs, low-stakes retrieval",
    cost: "Near zero",
    costLevel: 1,
    latency: "<0.5s",
    accuracy: "82%",
    tag: "via Ollama",
  },
];

export function InfrastructureSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="architecture"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Model Tiers
          </span>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              Three tiers.
              <br />
              <span className="text-muted-foreground">One smart router.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              BudgetMind connects to all three model tiers via a unified MCP interface. The router dynamically selects the right backend — you never have to hardcode a model again.
            </p>
          </div>
        </div>

        {/* Tier comparison table */}
        <div
          className={`border border-foreground/10 transition-all duration-700 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Table header */}
          <div className="grid grid-cols-6 border-b border-foreground/10 bg-foreground/[0.02]">
            <div className="col-span-2 px-8 py-5 font-mono text-xs text-muted-foreground tracking-widest">
              TIER
            </div>
            <div className="px-4 py-5 font-mono text-xs text-muted-foreground tracking-widest hidden md:block">
              COST
            </div>
            <div className="px-4 py-5 font-mono text-xs text-muted-foreground tracking-widest hidden md:block">
              LATENCY
            </div>
            <div className="px-4 py-5 font-mono text-xs text-muted-foreground tracking-widest hidden md:block">
              ACCURACY
            </div>
            <div className="px-4 py-5 font-mono text-xs text-muted-foreground tracking-widest hidden lg:block">
              BEST FOR
            </div>
          </div>

          {tiers.map((tier, index) => (
            <div
              key={tier.tier}
              className={`grid grid-cols-6 border-b last:border-b-0 border-foreground/10 group hover:bg-foreground/[0.02] transition-colors duration-200 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionDelay: `${index * 100 + 300}ms` }}
            >
              {/* Tier name + models */}
              <div className="col-span-2 px-8 py-6 border-r border-foreground/10">
                <div className="flex items-start justify-between mb-3">
                  <span className="font-medium">{tier.tier}</span>
                  {tier.tag && (
                    <span className="text-[10px] font-mono text-muted-foreground border border-foreground/10 px-2 py-0.5 rounded-full">
                      {tier.tag}
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {tier.models.map((model) => (
                    <span
                      key={model}
                      className="text-xs font-mono bg-foreground/5 px-2 py-1 rounded"
                    >
                      {model}
                    </span>
                  ))}
                </div>
              </div>

              {/* Cost */}
              <div className="px-4 py-6 hidden md:flex items-center border-r border-foreground/10">
                <div className="flex gap-1">
                  {[1, 2, 3].map((l) => (
                    <div
                      key={l}
                      className={`w-2 h-4 rounded-sm ${
                        l <= tier.costLevel ? "bg-foreground" : "bg-foreground/15"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Latency */}
              <div className="px-4 py-6 hidden md:flex items-center border-r border-foreground/10">
                <span className="font-mono text-sm">{tier.latency}</span>
              </div>

              {/* Accuracy */}
              <div className="px-4 py-6 hidden md:flex items-center border-r border-foreground/10">
                <span className="font-mono text-sm">{tier.accuracy}</span>
              </div>

              {/* Use case */}
              <div className="px-4 py-6 hidden lg:flex items-center">
                <span className="text-sm text-muted-foreground leading-relaxed">
                  {tier.use}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footnote */}
        <p className="mt-6 text-xs font-mono text-muted-foreground">
          * Accuracy benchmarked on internal task suite of 100+ diverse prompts. Cost relative to GPT-4o baseline.
        </p>
      </div>
    </section>
  );
}
