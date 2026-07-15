"use client";

import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    title: "Task Arrives",
    description:
      "A task enters BudgetMind from an orchestration pipeline (LangGraph or AutoGen). The input is tokenized and passed to the classification layer.",
    detail: "Input Layer → agent orchestration pipelines",
  },
  {
    number: "02",
    title: "Classification",
    description:
      "A lightweight BERT-based or embedding model classifies the task by type (code, reasoning, summarization), complexity (low / medium / high), and domain.",
    detail: "Classification Layer → fine-tuned BERT or sentence embeddings",
  },
  {
    number: "03",
    title: "Policy Routing",
    description:
      "The routing policy — trained via contextual bandit algorithms — selects a model tier: Frontier (GPT-4o, Claude Sonnet), Mid-tier (GPT-4o-mini, Haiku), or Local (Llama 3, Mistral, Phi-3 via Ollama).",
    detail: "Routing Layer → MCP connections to model backends",
  },
  {
    number: "04",
    title: "Execution",
    description:
      "The task is dispatched to the chosen model backend. Results are streamed back through a standardized interface regardless of which backend was selected.",
    detail: "Execution Layer → model backend APIs",
  },
  {
    number: "05",
    title: "Outcome Evaluation",
    description:
      "The Outcome Evaluator scores the result: test pass rate, quality rubric, or judge LLM evaluation. A cost-vs-quality delta is computed for this routing decision.",
    detail: "Feedback Loop → scoring + quality delta",
  },
  {
    number: "06",
    title: "Policy Update",
    description:
      "The Policy Updater stores the decision and outcome in SQLite and refines the bandit policy. The router improves with every task it processes.",
    detail: "Policy Updater → SQLite history + bandit update",
  },
];

export function HowItWorksSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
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

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isVisible]);

  return (
    <section
      id="how-it-works"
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
            System Architecture
          </span>
          <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-6">
            How BudgetMind
            <br />
            <span className="text-muted-foreground">routes your tasks.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Steps list */}
          <div className="space-y-0">
            {steps.map((step, index) => (
              <button
                key={step.number}
                type="button"
                onClick={() => setActiveStep(index)}
                className={`w-full text-left border-b border-foreground/10 py-8 group transition-all duration-300 ${
                  activeStep === index ? "" : "opacity-50 hover:opacity-75"
                } ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="flex items-start gap-6">
                  <span className="font-mono text-sm text-muted-foreground w-8 shrink-0 mt-1">
                    {step.number}
                  </span>
                  <div className="flex-1">
                    <h3 className={`text-lg font-medium mb-2 transition-colors duration-300 ${activeStep === index ? "text-foreground" : "text-foreground/70"}`}>
                      {step.title}
                    </h3>
                    {activeStep === index && (
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    )}
                  </div>
                  <span className={`shrink-0 w-1.5 h-1.5 rounded-full mt-2 transition-all duration-300 ${activeStep === index ? "bg-foreground" : "bg-foreground/20"}`} />
                </div>
              </button>
            ))}
          </div>

          {/* Right: Active step visual */}
          <div
            className={`lg:sticky lg:top-32 transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <div className="border border-foreground/10 p-10 min-h-[400px] flex flex-col justify-between">
              {/* Step number */}
              <div>
                <div className="text-[8rem] font-display text-foreground/5 leading-none mb-8">
                  {steps[activeStep].number}
                </div>
                <h3 className="text-3xl font-display mb-4">
                  {steps[activeStep].title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {steps[activeStep].description}
                </p>
              </div>

              {/* Detail tag */}
              <div className="border-t border-foreground/10 pt-6">
                <span className="font-mono text-xs text-muted-foreground">
                  {steps[activeStep].detail}
                </span>
              </div>
            </div>

            {/* Progress indicators */}
            <div className="flex gap-2 mt-4">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={`h-0.5 flex-1 transition-all duration-300 ${
                    i === activeStep ? "bg-foreground" : "bg-foreground/20"
                  }`}
                  aria-label={`Step ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
