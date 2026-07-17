import Link from "next/link";
import Image from "next/image";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { deleteProjectAction } from "./actions";

export default async function AdminProjectsPage() {
  const supabase = await createClient();
  const { data: projects } = await supabase
    .from("projects")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-foreground text-glow">
          Projects
        </h1>
        <Link
          href="/admin/projects/new"
          className="flex items-center gap-2 rounded-md bg-neon-blue/90 hover:bg-neon-blue px-4 py-2 font-mono text-sm text-white"
        >
          <Plus size={16} /> New Project
        </Link>
      </div>

      <div className="grid gap-4">
        {projects?.map((project) => (
          <div
            key={project.id}
            className="flex items-center gap-4 rounded-lg border border-white/10 bg-surface p-4"
          >
            {project.image_url ? (
              <Image
                src={project.image_url}
                alt={project.title}
                width={80}
                height={60}
                className="rounded-md object-cover shrink-0"
              />
            ) : (
              <div className="w-20 h-15 rounded-md bg-surface-2 shrink-0" />
            )}

            <div className="flex-1 min-w-0">
              <p className="text-foreground font-semibold truncate">
                {project.title}
              </p>
              <p className="text-xs font-mono text-muted truncate">
                {project.tech_stack.join(" / ")}
              </p>
            </div>

            <Link
              href={`/admin/projects/${project.id}/edit`}
              className="p-2 rounded-md hover:bg-surface-2 text-neon-blue"
            >
              <Pencil size={16} />
            </Link>

            <form action={deleteProjectAction.bind(null, project.id)}>
              <button
                type="submit"
                className="p-2 rounded-md hover:bg-surface-2 text-neon-magenta"
              >
                <Trash2 size={16} />
              </button>
            </form>
          </div>
        ))}

        {projects?.length === 0 && (
          <p className="text-muted font-mono text-sm">
            belum ada project, klik New Project untuk mulai
          </p>
        )}
      </div>
    </div>
  );
}
