import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { updateProjectAction } from "../../actions";

export default async function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data: project } = await supabase
    .from("projects")
    .select("*")
    .eq("id", id)
    .single();

  if (!project) {
    notFound();
  }

  const updateWithId = updateProjectAction.bind(null, id);

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground text-glow mb-6">
        Edit Project
      </h1>
      <ProjectForm action={updateWithId} defaultValues={project} />
    </div>
  );
}