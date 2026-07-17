"use client";

import { useActionState } from "react";
import { Lock, Mail } from "lucide-react";
import { loginAction, type LoginState } from "./actions";

const initialState: LoginState = {};

export default function LoginPage() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <main className="min-h-screen grid-bg flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-sm rounded-lg border border-neon-blue/20 bg-surface p-8 glow-blue">
        <p className="font-mono text-xs text-neon-blue mb-2">admin access</p>
        <h1 className="text-2xl font-bold text-foreground text-glow mb-6">
          Login
        </h1>

        <form action={formAction} className="space-y-4">
          <div>
            <label className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
              <Mail size={14} /> email
            </label>
            <input
              type="email"
              name="email"
              required
              autoComplete="email"
              className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue transition-colors"
              placeholder="admin@example.com"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 text-xs font-mono text-muted mb-1">
              <Lock size={14} /> password
            </label>
            <input
              type="password"
              name="password"
              required
              autoComplete="current-password"
              className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue transition-colors"
              placeholder="********"
            />
          </div>

          {state.error && (
            <p className="text-sm text-neon-magenta font-mono">
              [ ! ] {state.error}
            </p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="w-full rounded-md bg-neon-blue/90 hover:bg-neon-blue py-2 font-mono text-sm text-white transition-colors disabled:opacity-50"
          >
            {isPending ? "Signing In..." : "Sign In"}
          </button>
        </form>
      </div>
    </main>
  );
}
