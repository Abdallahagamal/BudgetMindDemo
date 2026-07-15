"use client";

import { useEffect, useRef, useState } from "react";
import { ExternalLink } from "lucide-react";

const researchItems = [
  {
    category: "KEY CHALLENGE",
    title: "Reliable Quality Measurement",
    description:
      "Designing metrics that work across diverse tasks — code (test pass rate), language (rubric scoring), reasoning (judge LLM) — without a single unified signal.",
  },
  {
    category: "KEY CHALLENGE",
    title: "Cost-Quality Tradeoff Stability",
    description:
      "Preventing the optimizer from collapsing to always-local routing to minimize cost. A quality floor constraint is enforced in the bandit reward function.",
  },
  {
    category: "KEY CHALLENGE",
    title: "Policy Transferability",
    description:
      "Routing policies trained on one pipeline (e.g., PatchMind) need to bootstrap a new pipeline (e.g., NarrativeOps) without starting from scratch.",
  },
  {
    category: "RELATED WORK",
    title: "OpenAI Function Calling",
    description:
      "Manual routing between GPT-4 and GPT-3.5 based on developer rules. BudgetMind replaces static rules with learned, adaptive policies.",
  },
  {
    category: "RELATED WORK",
    title: "LangChain Router Chains",
    description:
      "Rule-based routing between models using task heuristics. BudgetMind generalizes this with ML-driven policies that improve over time.",
  },
  {
    category: "RELATED WORK",
    title: "Bandit-Based ML Serving",
    description:
      "Academic work on adaptive routing in ML inference pipelines. BudgetMind applies this paradigm specifically to LLM multi-agent orchestration.",
  },
];

const deliverables = [
  { label: "Working Router", detail: "Integrated into 2+ agent projects (code-heavy + language-heavy)" },
  { label: "Evaluation Benchmarks", detail: "Token cost reduction + quality delta across 100+ tasks" },
  { label: "Learning Curve Analysis", detail: "How routing decisions evolve over time with more data" },
  { label: "Comparative Study", detail: "Learned vs static vs random routing — side-by-side" },
  { label: "Research Report", detail: "Convergence speed, transferability, and adaptive routing insights" },
];

export function ResearchSection() {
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
      id="research"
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
            Research Context
          </span>
          <div className="grid lg:grid-cols-2 gap-12 items-end">
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
              Challenges &amp;
              <br />
              <span className="text-muted-foreground">related work.</span>
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed">
              BudgetMind is a graduation research project. These are the open problems we are solving and the prior art we build on.
            </p>
          </div>
        </div>

        {/* Research grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10 mb-20">
          {researchItems.map((item, index) => (
            <div
              key={item.title}
              className={`bg-background p-8 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <span className="font-mono text-[10px] text-muted-foreground tracking-widest block mb-4">
                {item.category}
              </span>
              <h3 className="text-lg font-medium mb-3">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Deliverables */}
        <div
          className={`transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h3 className="text-2xl font-display tracking-tight mb-8">
            Project Deliverables
          </h3>
          <div className="space-y-0 border border-foreground/10">
            {deliverables.map((item, index) => (
              <div
                key={item.label}
                className="flex items-start gap-8 px-8 py-6 border-b last:border-b-0 border-foreground/10 group hover:bg-foreground/[0.02] transition-colors"
              >
                <span className="font-mono text-sm text-muted-foreground w-6 shrink-0 mt-0.5">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <span className="font-medium">{item.label}</span>
                </div>
                <p className="text-sm text-muted-foreground max-w-md text-right hidden md:block">
                  {item.detail}
                </p>
                <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-0.5" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
