import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const { count: projectCount } = await supabase
    .from("projects")
    .select("*", { count: "exact", head: true });

  const { count: unreadCount } = await supabase
    .from("contact_messages")
    .select("*", { count: "exact", head: true })
    .eq("is_read", false);

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground text-glow mb-6">
        Dashboard
      </h1>

      <div className="grid grid-cols-2 gap-4 max-w-md">
        <div className="rounded-lg border border-neon-blue/20 bg-surface p-5">
          <p className="font-mono text-xs text-muted mb-1">Total Projects</p>
          <p className="text-3xl font-bold text-neon-blue">
            {projectCount ?? 0}
          </p>
        </div>
        <div className="rounded-lg border border-neon-magenta/20 bg-surface p-5">
          <p className="font-mono text-xs text-muted mb-1">Unread Messages</p>
          <p className="text-3xl font-bold text-neon-magenta">
            {unreadCount ?? 0}
          </p>
        </div>
      </div>
    </div>
  );
}
