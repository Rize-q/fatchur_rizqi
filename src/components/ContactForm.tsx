"use client";

import { useActionState, useEffect, useRef } from "react";
import { Send } from "lucide-react";
import {
  submitContactAction,
  type ContactFormState,
} from "@/app/(public)/contact/actions";

const initialState: ContactFormState = {};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactAction,
    initialState,
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      <div>
        <label className="block text-xs font-mono text-muted mb-1">Nama</label>
        <input
          name="name"
          required
          className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
        />
      </div>

      <div>
        <label className="block text-xs font-mono text-muted mb-1">Email</label>
        <input
          name="email"
          type="email"
          required
          className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
        />
      </div>

      <div>
        <label className="block text-xs font-mono text-muted mb-1">
          Pesan
        </label>
        <textarea
          name="message"
          required
          rows={5}
          className="w-full rounded-md bg-surface-2 border border-white/10 px-3 py-2 text-foreground outline-none focus:border-neon-blue"
        />
      </div>

      {state.error && (
        <p className="text-sm text-neon-magenta font-mono">
          [ ! ] {state.error}
        </p>
      )}
      {state.success && (
        <p className="text-sm text-neon-blue font-mono">
          [ ok ] Pesan terkirim, terima kasih!
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex items-center gap-2 rounded-md bg-neon-blue/90 hover:bg-neon-blue px-5 py-2 font-mono text-sm text-white disabled:opacity-50"
      >
        <Send size={16} /> {isPending ? "Sending..." : "Send Message ->"}
      </button>
    </form>
  );
}
