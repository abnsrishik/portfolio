"use client";

import { motion } from "framer-motion";

interface ProjectDetailClientProps {
  project: {
    problemStatement: string;
    solution: string;
    challenges: string;
    learnings: string;
    suggestedArchitectureDiagram?: string;
  };
}

export default function ProjectDetailClient({ project }: ProjectDetailClientProps) {
  const sections = [
    {
      label: "Problem",
      content: project.problemStatement,
    },
    {
      label: "Solution",
      content: project.solution,
    },
  ];

  return (
    <div className="space-y-8">
      {sections.map((section, i) => (
        <motion.div
          key={section.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ delay: i * 0.1 }}
        >
          <div className="rounded-2xl bg-muted/5 border border-border/50 p-6">
            <h3 className="text-lg font-semibold mb-3 text-primary/80 font-mono">
              {section.label}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {section.content}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
