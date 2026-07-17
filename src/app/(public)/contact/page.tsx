import { Mail, Link2, Code2 } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <p className="font-mono text-xs text-neon-blue mb-2">Hubungi Saya</p>
        <h1 className="text-3xl font-bold text-foreground text-glow mb-10">
          Contact
        </h1>

        <div className="grid md:grid-cols-2 gap-10">
          <ContactForm />

          <div className="space-y-4">
            <h2 className="font-mono text-sm text-muted mb-4">
              [ Contact Info ]
            </h2>
            <div className="flex items-center gap-3 text-foreground">
              <Mail size={18} className="text-neon-blue" />
              <span>rizzcoder@gmail.com</span>
            </div>
            <div className="flex items-center gap-3 text-foreground">
              <Code2 size={18} className="text-neon-blue" />
              <span>github.com/Rize-q</span>
            </div>
            <div className="flex items-center gap-3 text-foreground">
              <Link2 size={18} className="text-neon-blue" />
              <span>linkedin.com/in/rizqi</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
