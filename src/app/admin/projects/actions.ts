"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  projectSchema,
  validateImageFile,
} from "@/lib/validations/project";

export type ProjectFormState = {
  error?: string;
};

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // PENTING: re-check session di server sebelum eksekusi apa pun.
  // Jangan pernah percaya bahwa "user sudah lolos middleware" itu cukup —
  // Server Action bisa dipanggil langsung tanpa lewat render halaman.
  if (!user) {
    throw new Error("Unauthorized");
  }
  return { supabase, user };
}

async function uploadImageIfPresent(
  supabase: Awaited<ReturnType<typeof createClient>>,
  formData: FormData
): Promise<{ url?: string; error?: string }> {
  const file = formData.get("image") as File | null;

  if (!file || file.size === 0) {
    return {}; // tidak ada file baru, dianggap tidak diubah
  }

  const validationError = validateImageFile(file);
  if (validationError) {
    return { error: validationError };
  }

  const ext = file.name.split(".").pop();
  const fileName = `${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from("project-images")
    .upload(fileName, file, { contentType: file.type });

  if (uploadError) {
    return { error: "Gagal upload gambar: " + uploadError.message };
  }

  const {
    data: { publicUrl },
  } = supabase.storage.from("project-images").getPublicUrl(fileName);

  return { url: publicUrl };
}

export async function createProjectAction(
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const { supabase } = await requireUser();

  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    tech_stack: formData.get("tech_stack"),
    link_demo: formData.get("link_demo"),
    link_github: formData.get("link_github"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { url, error: uploadError } = await uploadImageIfPresent(
    supabase,
    formData
  );
  if (uploadError) {
    return { error: uploadError };
  }

  const { error } = await supabase.from("projects").insert({
    title: parsed.data.title,
    description: parsed.data.description,
    tech_stack: parsed.data.tech_stack,
    link_demo: parsed.data.link_demo || null,
    link_github: parsed.data.link_github || null,
    image_url: url ?? null,
  });

  if (error) {
    return { error: "Gagal menyimpan project: " + error.message };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  redirect("/admin/projects");
}

export async function updateProjectAction(
  id: string,
  _prevState: ProjectFormState,
  formData: FormData
): Promise<ProjectFormState> {
  const { supabase } = await requireUser();

  const parsed = projectSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
    tech_stack: formData.get("tech_stack"),
    link_demo: formData.get("link_demo"),
    link_github: formData.get("link_github"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { url, error: uploadError } = await uploadImageIfPresent(
    supabase,
    formData
  );
  if (uploadError) {
    return { error: uploadError };
  }

  const updatePayload: Record<string, unknown> = {
    title: parsed.data.title,
    description: parsed.data.description,
    tech_stack: parsed.data.tech_stack,
    link_demo: parsed.data.link_demo || null,
    link_github: parsed.data.link_github || null,
  };
  if (url) {
    updatePayload.image_url = url;
  }

  const { error } = await supabase
    .from("projects")
    .update(updatePayload)
    .eq("id", id);

  if (error) {
    return { error: "Gagal update project: " + error.message };
  }

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
  redirect("/admin/projects");
}

export async function deleteProjectAction(id: string) {
  // requireUser() melempar error kalau tidak ada session —
  // ini yang mencegah delete dieksekusi tanpa auth valid,
  // TIDAK bergantung pada konfirmasi dialog di client.
  await requireUser();

  const supabase = await createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);

  if (error) {
    throw new Error("Gagal menghapus project: " + error.message);
  }

  revalidatePath("/admin/projects");
  revalidatePath("/projects");
}