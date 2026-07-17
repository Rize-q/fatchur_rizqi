import Image from "next/image";
import { ExternalLink, Code2 } from "lucide-react";
import type { Database } from "@/types/database";

type Project = Database["public"]["Tables"]["projects"]["Row"];

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="rounded-lg border border-white/10 bg-surface overflow-hidden hover:border-neon-blue/40 transition-colors group">
      <div className="aspect-video bg-surface-2 relative overflow-hidden">
        {project.image_url ? (
          <Image
            src={project.image_url}
            alt={project.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted font-mono text-xs">
            [ no image ]
          </div>
        )}
      </div>

      <div className="p-5">
        <h3 className="font-bold text-foreground mb-2">{project.title}</h3>
        <p className="text-sm text-foreground/70 line-clamp-2 mb-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="text-xs font-mono px-2 py-0.5 rounded-full border border-neon-blue/30 text-neon-blue"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {project.link_demo && (
            <a
              href={project.link_demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-mono text-neon-blue hover:text-glow"
            >
              <ExternalLink size={13} /> demo
            </a>
          )}
          {project.link_github && (
            <a
              href={project.link_github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs font-mono text-muted hover:text-foreground"
            >
              <Code2 size={13} /> source
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
