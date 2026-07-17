import { createClient } from "@/lib/supabase/server";
import { ProjectsGrid } from "@/components/ProjectsGrid";

export default async function ProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="max-w-5xl mx-auto px-4 py-20">
      <p className="font-mono text-xs text-neon-blue mb-2">{"Portfolio"}</p>
      <h1 className="text-3xl font-bold text-foreground text-glow mb-10">
        Projects
      </h1>

      <ProjectsGrid projects={projects ?? []} />
    </main>
  );
}