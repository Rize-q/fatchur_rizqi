import { ProjectForm } from "@/components/admin/ProjectForm";
import { createProjectAction } from "../actions";

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground text-glow mb-6">
        New Project
      </h1>
      <ProjectForm action={createProjectAction} />
    </div>
  );
}