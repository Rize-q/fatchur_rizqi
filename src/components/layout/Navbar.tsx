"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, LayoutDashboard } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="font-mono text-xl font-bold text-foreground text-glow">
          {"My Portfolio"}
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-base transition-colors ${
                pathname === link.href
                  ? "text-neon-blue text-glow"
                  : "text-muted hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            title="Admin Panel"
            className="flex items-center gap-1.5 rounded-md border border-white/10 px-3 py-1.5 font-mono text-base text-muted hover:text-neon-blue hover:border-neon-blue/40 transition-colors"
          >
            <LayoutDashboard size={15} /> Admin
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <nav className="md:hidden border-t border-white/10 bg-surface px-4 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-mono text-base ${
                pathname === link.href ? "text-neon-blue" : "text-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admin"
            onClick={() => setOpen(false)}
            className="flex items-center gap-1.5 font-mono text-base text-muted"
          >
            <LayoutDashboard size={15} /> admin
          </Link>
        </nav>
      )}
    </header>
  );
}