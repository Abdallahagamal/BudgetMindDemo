"use client";

import { useEffect, useRef, useState } from "react";
import {
  Brain,
  GitBranch,
  BarChart3,
  RefreshCw,
  Zap,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Task Classifier",
    description:
      "A lightweight fine-tuned classifier (BERT-based) categorizes incoming tasks by type, complexity, and domain — in under 100ms.",
    tag: "ML COMPONENT",
  },
  {
    icon: GitBranch,
    title: "Routing Policy Learner",
    description:
      "Chooses the appropriate model tier (frontier, mid-tier, local) based on historical outcomes using bandit algorithms.",
    tag: "CORE ENGINE",
  },
  {
    icon: BarChart3,
    title: "Outcome Evaluator",
    description:
      "Measures task success via test pass rates, quality scores, and judge evaluation — creating a reliable quality signal.",
    tag: "FEEDBACK LOOP",
  },
  {
    icon: RefreshCw,
    title: "Policy Updater",
    description:
      "Refines routing decisions over time using contextual bandits or learned policy networks. Gets smarter with every task.",
    tag: "ADAPTIVE LEARNING",
  },
  {
    icon: Zap,
    title: "Graceful Fallback",
    description:
      "When the router misclassifies complexity, automatic escalation to the next tier ensures quality is never compromised.",
    tag: "RELIABILITY",
  },
  {
    icon: Shield,
    title: "SQLite History Store",
    description:
      "All routing decisions and outcomes are persisted locally in SQLite — fully auditable and portable across pipelines.",
    tag: "DATA LAYER",
  },
];

export function FeaturesSection() {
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
      id="features"
      ref={sectionRef}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div
          className={`max-w-2xl mb-20 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
            <span className="w-8 h-px bg-foreground/30" />
            Agent Roles &amp; ML Components
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            Four agents.
            <br />
            <span className="text-muted-foreground">One intelligent loop.</span>
          </h2>
          <p className="text-xl text-muted-foreground leading-relaxed">
            BudgetMind decomposes adaptive routing into four cooperative agents that continuously observe, decide, execute, and learn.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className={`bg-background p-10 group hover:bg-foreground/[0.02] transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-10 h-10 border border-foreground/10 flex items-center justify-center group-hover:border-foreground/30 transition-colors">
                    <Icon className="w-5 h-5" strokeWidth={1.5} />
                  </div>
                  <span className="text-[10px] font-mono text-muted-foreground tracking-widest">
                    {feature.tag}
                  </span>
                </div>
                <h3 className="text-lg font-medium mb-3">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
