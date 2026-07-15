"use client";

export function FooterSection() {
  const currentYear = new Date().getFullYear();

  const sections = [
    {
      title: "Library",
      links: [
        { name: "Installation", href: "#developers" },
        { name: "Quick Start", href: "#developers" },
        { name: "API Reference", href: "#" },
        { name: "Changelog", href: "#" },
      ],
    },
    {
      title: "Architecture",
      links: [
        { name: "Task Classifier", href: "#features" },
        { name: "Routing Policy", href: "#features" },
        { name: "Outcome Evaluator", href: "#features" },
        { name: "Model Tiers", href: "#architecture" },
      ],
    },
    {
      title: "Research",
      links: [
        { name: "Key Challenges", href: "#research" },
        { name: "Related Work", href: "#research" },
        { name: "Deliverables", href: "#research" },
        { name: "Benchmarks", href: "#" },
      ],
    },
    {
      title: "Integrations",
      links: [
        { name: "LangGraph", href: "#integrations" },
        { name: "AutoGen", href: "#integrations" },
        { name: "Ollama", href: "#integrations" },
        { name: "GitHub", href: "https://github.com" },
      ],
    },
  ];

  return (
    <footer className="border-t border-foreground/10 py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        {/* Top section */}
        <div className="grid lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <span className="font-display text-2xl">BudgetMind</span>
              <span className="ml-2 bg-foreground text-background font-mono px-1.5 py-0.5 rounded text-[10px]">
                v0.1
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              Adaptive LLM Router. Learns which model to use, task by task.
            </p>
            <div className="flex flex-col gap-2 text-sm font-mono text-muted-foreground">
              <span>Python 3.10+</span>
              <span>MIT License</span>
              <span>Open Source</span>
            </div>
          </div>

          {/* Link sections */}
          {sections.map((section) => (
            <div key={section.title}>
              <h4 className="text-xs font-mono text-muted-foreground tracking-widest mb-6">
                {section.title.toUpperCase()}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-sm text-foreground/70 hover:text-foreground transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-foreground/10 pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <span className="text-sm text-muted-foreground font-mono">
            © {currentYear} BudgetMind — Graduation Project
          </span>
          <div className="flex items-center gap-8 text-sm text-muted-foreground">
            <a href="https://github.com" className="hover:text-foreground transition-colors">
              GitHub
            </a>
            <a href="#research" className="hover:text-foreground transition-colors">
              Research Paper
            </a>
            <a href="#developers" className="hover:text-foreground transition-colors">
              Documentation
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
