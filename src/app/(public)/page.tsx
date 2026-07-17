import Link from "next/link";
import { ArrowRight, FolderKanban, Code2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { ProjectCard } from "@/components/ProjectCard";
import Image from "next/image";

export default async function HomePage() {
  const supabase = await createClient();

  const { data: recentProjects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(3);

  const { count: projectCount } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true });

  const techStackCount = new Set(
    recentProjects?.flatMap((p) => p.tech_stack) ?? [],
  ).size;

  return (
    <main>
      {/* Hero */}
      <section className="grid-bg px-4 py-28 text-center">
        <div className="mx-auto mb-8 w-36 h-36 rounded-full overflow-hidden border-2 border-neon-blue/40 glow-blue">
          <Image
            src="/IMG_9428.jpg"
            alt="Foto profil"
            width={144}
            height={144}
            className="w-full h-full object-cover"
            priority
          />
        </div>
        <p className="font-mono text-sm text-neon-blue mb-4">
          {"Assalamualaikum, brother! Kenalin saya"}
        </p>
        <h1 className="text-4xl md:text-6xl font-bold text-foreground text-glow mb-4">
          Fatchur Rizqi
        </h1>
        <p className="text-lg text-foreground/70 max-w-xl mx-auto mb-8">
          Fullstack developer yang membangun produk web modern, cepat, dan aman.
        </p>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-md bg-neon-blue/90 hover:bg-neon-blue px-6 py-3 font-mono text-sm text-white glow-blue transition-colors"
        >
          View Projects <ArrowRight size={16} />
        </Link>
      </section>

      {/* Stats */}
      <section className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-2 gap-4 max-w-md mx-auto">
        <div className="rounded-lg border border-neon-blue/20 bg-surface p-6 text-center">
          <FolderKanban className="mx-auto text-neon-blue mb-2" size={24} />
          <p className="text-3xl font-bold text-foreground">
            {projectCount ?? 0}
          </p>
          <p className="text-xs font-mono text-muted mt-1">Projects</p>
        </div>
        <div className="rounded-lg border border-neon-magenta/20 bg-surface p-6 text-center">
          <Code2 className="mx-auto text-neon-magenta mb-2" size={24} />
          <p className="text-3xl font-bold text-foreground">{techStackCount}</p>
          <p className="text-xs font-mono text-muted mt-1">Tech Used</p>
        </div>
      </section>

      {/* Recent projects */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-foreground">
            Recent Projects
          </h2>
          <Link
            href="/projects"
            className="font-mono text-sm text-neon-blue hover:text-glow"
          >
            View All -&gt;
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {recentProjects?.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {recentProjects?.length === 0 && (
          <p className="text-muted font-mono text-sm">{"belum ada project"}</p>
        )}
      </section>
    </main>
  );
}
