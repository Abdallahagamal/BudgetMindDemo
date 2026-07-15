"use client";

import { useEffect, useRef, useState } from "react";

const integrations = [
  { name: "LangGraph", type: "Orchestration", description: "Native integration with LangGraph agent graphs via custom router nodes." },
  { name: "AutoGen", type: "Orchestration", description: "Drop-in router agent compatible with AutoGen multi-agent conversations." },
  { name: "GPT-4o", type: "Frontier LLM", description: "OpenAI's flagship model — used for high-complexity tasks only." },
  { name: "Claude Sonnet", type: "Frontier LLM", description: "Anthropic's reasoning model for multi-step analysis and synthesis." },
  { name: "GPT-4o-mini", type: "Mid-Tier LLM", description: "Cost-effective OpenAI model for moderate-difficulty tasks." },
  { name: "Claude Haiku", type: "Mid-Tier LLM", description: "Anthropic's fastest model, ideal for structured extraction." },
  { name: "Ollama", type: "Local Runtime", description: "Run Llama 3, Mistral, and Phi-3 locally with zero API costs." },
  { name: "SQLite", type: "Data Store", description: "Embedded persistence layer for routing history and policy state." },
  { name: "MCP", type: "Protocol", description: "Model Context Protocol provides a unified interface across all model backends." },
];

const typeColors: Record<string, string> = {
  "Orchestration": "bg-foreground text-background",
  "Frontier LLM": "bg-foreground/10 text-foreground",
  "Mid-Tier LLM": "bg-foreground/10 text-foreground",
  "Local Runtime": "bg-foreground/5 text-foreground/70",
  "Data Store": "bg-foreground/5 text-foreground/70",
  "Protocol": "bg-foreground/5 text-foreground/70",
};

export function IntegrationsSection() {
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
      id="integrations"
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
            Tech Stack &amp; Integrations
          </span>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              Works with your
              <br />
              <span className="text-muted-foreground">existing stack.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              BudgetMind integrates with the tools you already use. Plug it into LangGraph or AutoGen pipelines with a single import.
            </p>
          </div>
        </div>

        {/* Integrations grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {integrations.map((integration, index) => (
            <div
              key={integration.name}
              className={`border border-foreground/10 p-6 group hover:border-foreground/30 hover:bg-foreground/[0.02] transition-all duration-300 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-medium text-lg">{integration.name}</h3>
                <span className={`text-[10px] font-mono px-2 py-1 rounded-full shrink-0 ml-2 ${typeColors[integration.type]}`}>
                  {integration.type}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {integration.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
