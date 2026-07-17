"use client";

import { useActionState } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";
import type { ProjectFormState } from "@/app/admin/projects/actions";

type Props = {
  action: (
    state: ProjectFormState,
    formData: FormData,
  ) => Promise<ProjectFormState>;
  defaultValues?: {
    title: string;
    description: string;
    tech_stack: string[];
    link_demo: string | null;
    link_github: string | null;
    image_url: string | null;
  };
};

const initialState: ProjectFormState = {};

export function ProjectForm({ action, defaultValues }: Props) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-5 max-w-xl">
      <div>
        <label className="block text-xs font-mono text-muted mb-1">Title</label>
        <input
          name="title"
          required
          defaultValue={defaultValues?.title}
          className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
        />
      </div>

      <div>
        <label className="block text-xs font-mono text-muted mb-1">
          Description
        </label>
        <textarea
          name="description"
          required
          rows={4}
          defaultValue={defaultValues?.description}
          className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
        />
      </div>

      <div>
        <label className="block text-xs font-mono text-muted mb-1">
          Tech Stack <span className="text-muted">(pisahkan koma)</span>
        </label>
        <input
          name="tech_stack"
          required
          defaultValue={defaultValues?.tech_stack.join(", ")}
          placeholder="Next.js, TypeScript, Supabase"
          className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-mono text-muted mb-1">
            Link Demo
          </label>
          <input
            name="link_demo"
            type="url"
            defaultValue={defaultValues?.link_demo ?? ""}
            placeholder="https://..."
            className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
          />
        </div>
        <div>
          <label className="block text-xs font-mono text-muted mb-1">
            Link GitHub
          </label>
          <input
            name="link_github"
            type="url"
            defaultValue={defaultValues?.link_github ?? ""}
            placeholder="https://github.com/..."
            className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
          />
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-xs font-mono text-muted mb-2">
          <ImagePlus size={14} /> Image{" "}
          {defaultValues && "(kosongkan jika tidak diubah)"}
        </label>
        {defaultValues?.image_url && (
          <Image
            src={defaultValues.image_url}
            alt="current"
            width={120}
            height={80}
            className="rounded-md mb-2 object-cover"
          />
        )}
        <input
          name="image"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="w-full text-sm text-muted file:mr-3 file:rounded-md file:border-0 file:bg-neon-blue/20 file:px-3 file:py-2 file:text-neon-blue file:font-mono"
        />
        <p className="text-xs text-muted mt-1 font-mono">
          max 2MB, jpg/png/webp
        </p>
      </div>

      {state.error && (
        <p className="text-sm text-neon-magenta font-mono">
          [ ! ] {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-neon-blue/90 hover:bg-neon-blue px-5 py-2 font-mono text-sm text-white transition-colors disabled:opacity-50"
      >
        {isPending ? "saving..." : "save ->"}
      </button>
    </form>
  );
}
