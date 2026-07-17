import { z } from "zod";

export const projectSchema = z.object({
  title: z.string().min(3, "Judul minimal 3 karakter").max(100),
  description: z.string().min(10, "Deskripsi minimal 10 karakter").max(2000),
  tech_stack: z
    .string()
    .min(1, "Minimal 1 tech stack")
    .transform((val) =>
      val
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    ),
  link_demo: z
    .string()
    .trim()
    .url("URL demo tidak valid")
    .optional()
    .or(z.literal("")),
  link_github: z
    .string()
    .trim()
    .url("URL github tidak valid")
    .optional()
    .or(z.literal("")),
});

export type ProjectInput = z.infer<typeof projectSchema>;

// Validasi file di SERVER (bukan cuma client) — sesuai requirement Anda
export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024; // 2MB

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
    return "Tipe file harus jpg, png, atau webp";
  }
  if (file.size > MAX_IMAGE_SIZE) {
    return "Ukuran file maksimal 2MB";
  }
  return null;
}