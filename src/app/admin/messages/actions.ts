"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Unauthorized");
  }
  return supabase;
}

export async function markAsReadAction(id: string) {
  const supabase = await requireUser();

  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: true })
    .eq("id", id);

  if (error) {
    throw new Error("Gagal update status: " + error.message);
  }

  revalidatePath("/admin/messages");
  revalidatePath("/admin");
}