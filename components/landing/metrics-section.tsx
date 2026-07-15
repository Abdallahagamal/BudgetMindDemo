"use client";

import { useEffect, useRef, useState } from "react";

const metrics = [
  {
    value: "70%",
    label: "Cost Reduction",
    description:
      "Average token cost savings across 100+ benchmark tasks compared to always using frontier models.",
  },
  {
    value: "<3%",
    label: "Quality Delta",
    description:
      "Maximum quality degradation observed when routing non-complex tasks to local or mid-tier models.",
  },
  {
    value: "0.1s",
    label: "Routing Latency",
    description:
      "Average time for the task classifier + policy router to select a model tier and dispatch the request.",
  },
  {
    value: "50+",
    label: "Tasks to Converge",
    description:
      "Number of tasks needed for the bandit policy to converge on near-optimal routing decisions per task category.",
  },
];

export function MetricsSection() {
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
            Evaluation Benchmarks
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight">
            Numbers that
            <br />
            <span className="text-muted-foreground">speak for themselves.</span>
          </h2>
        </div>

        {/* Metrics grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-foreground/10">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`bg-background p-10 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="text-6xl lg:text-7xl font-display tracking-tight mb-4">
                {metric.value}
              </div>
              <div className="text-sm font-medium mb-3">{metric.label}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {metric.description}
              </p>
            </div>
          ))}
        </div>

        {/* Comparison note */}
        <div
          className={`mt-12 border border-foreground/10 p-8 transition-all duration-700 delay-400 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <div className="grid lg:grid-cols-3 gap-8">
            <div>
              <span className="font-mono text-xs text-muted-foreground tracking-widest block mb-3">
                LEARNED ROUTING (BudgetMind)
              </span>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-foreground/10 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-foreground rounded-full" style={{ width: "30%" }} />
                </div>
                <span className="font-mono text-sm">30% of frontier cost</span>
              </div>
            </div>
            <div>
              <span className="font-mono text-xs text-muted-foreground tracking-widest block mb-3">
                STATIC TIER ASSIGNMENT
              </span>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-foreground/10 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-foreground/60 rounded-full" style={{ width: "65%" }} />
                </div>
                <span className="font-mono text-sm">65% of frontier cost</span>
              </div>
            </div>
            <div>
              <span className="font-mono text-xs text-muted-foreground tracking-widest block mb-3">
                ALWAYS FRONTIER (BASELINE)
              </span>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-foreground/10 h-2 rounded-full overflow-hidden">
                  <div className="h-full bg-foreground/30 rounded-full" style={{ width: "100%" }} />
                </div>
                <span className="font-mono text-sm">100% cost</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
