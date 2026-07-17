import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, FolderKanban, Mail, LogOut, Home } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "./actions";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen flex bg-background">
      <aside className="w-60 shrink-0 border-r border-white/10 bg-surface p-4 flex flex-col">
        <p className="font-mono text-xs text-neon-blue mb-6">Admin Panel</p>

        <nav className="flex flex-col gap-1 flex-1">
          <Link href="/admin" className="flex items-center gap-2 rounded-md px-3 py-2 text-base text-foreground hover:bg-surface-2 hover:text-neon-blue transition-colors">
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link href="/admin/projects" className="flex items-center gap-2 rounded-md px-3 py-2 text-base text-foreground hover:bg-surface-2 hover:text-neon-blue transition-colors">
            <FolderKanban size={16} /> Projects
          </Link>
          <Link href="/admin/messages" className="flex items-center gap-2 rounded-md px-3 py-2 text-base text-foreground hover:bg-surface-2 hover:text-neon-blue transition-colors">
            <Mail size={16} /> Messages
          </Link>
        </nav>

        <div className="border-t border-white/10 pt-4 space-y-3">
          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-muted hover:text-neon-blue transition-colors"
          >
            <Home size={16} /> Back to site
          </Link>
          <p className="font-mono text-xs text-muted truncate">{user.email}</p>
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex items-center gap-2 text-sm text-neon-magenta hover:text-glow transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}