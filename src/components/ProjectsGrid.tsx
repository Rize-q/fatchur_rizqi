"use client";

import { useMemo, useState } from "react";
import { ProjectCard } from "@/components/ProjectCard";
import type { Database } from "@/types/database";

type Project = Database["public"]["Tables"]["projects"]["Row"];

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const allTechs = useMemo(() => {
    const set = new Set<string>();
    projects.forEach((p) => p.tech_stack.forEach((t) => set.add(t)));
    return Array.from(set).sort();
  }, [projects]);

  const filtered = useMemo(() => {
    if (activeFilter === "all") return projects;
    return projects.filter((p) => p.tech_stack.includes(activeFilter));
  }, [projects, activeFilter]);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-10">
        <button
          onClick={() => setActiveFilter("all")}
          className={`rounded-full px-3 py-1.5 text-sm font-mono transition-colors ${
            activeFilter === "all"
              ? "bg-neon-blue text-white"
              : "border border-white/10 text-muted hover:text-foreground"
          }`}
        >
          all
        </button>
        {allTechs.map((tech) => (
          <button
            key={tech}
            onClick={() => setActiveFilter(tech)}
            className={`rounded-full px-3 py-1.5 text-sm font-mono transition-colors ${
              activeFilter === tech
                ? "bg-neon-blue text-white"
                : "border border-white/10 text-muted hover:text-foreground"
            }`}
          >
            {tech}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-muted font-mono text-sm">
          {"tidak ada project dengan tech stack ini"}
        </p>
      )}
    </div>
  );
}
