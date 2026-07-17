import { Mail, MailOpen } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { markAsReadAction } from "./actions";

export default async function AdminMessagesPage() {
  const supabase = await createClient();
  const { data: messages } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1 className="text-2xl font-bold text-foreground text-glow mb-6">
        Messages
      </h1>

      <div className="grid gap-3">
        {messages?.map((msg) => (
          <div
            key={msg.id}
            className={`rounded-lg border p-4 ${
              msg.is_read
                ? "border-white/10 bg-surface"
                : "border-neon-blue/30 bg-surface glow-blue"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  {msg.is_read ? (
                    <MailOpen size={14} className="text-muted shrink-0" />
                  ) : (
                    <Mail size={14} className="text-neon-blue shrink-0" />
                  )}
                  <p className="font-semibold text-foreground truncate">
                    {msg.name}
                  </p>
                  <span className="text-xs font-mono text-muted truncate">
                    {msg.email}
                  </span>
                </div>
                <p className="text-sm text-foreground/80 whitespace-pre-wrap">
                  {msg.message}
                </p>
                <p className="text-xs font-mono text-muted mt-2">
                  {new Date(msg.created_at).toLocaleString("id-ID")}
                </p>
              </div>

              {!msg.is_read && (
                <form action={markAsReadAction.bind(null, msg.id)}>
                  <button
                    type="submit"
                    className="shrink-0 rounded-md border border-neon-blue/30 px-3 py-1.5 font-mono text-xs text-neon-blue hover:bg-neon-blue/10"
                  >
                    Mark Read
                  </button>
                </form>
              )}
            </div>
          </div>
        ))}

        {messages?.length === 0 && (
          <p className="text-muted font-mono text-sm">belum ada pesan masuk</p>
        )}
      </div>
    </div>
  );
}
