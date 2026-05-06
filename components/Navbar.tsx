"use client";

import { useState } from "react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, Zap } from "lucide-react";

const links = [
  { href: "/#introduction", label: "Introduction" },
  { href: "/demand-response", label: "Demand Response" },
  { href: "/b2b-trading", label: "B2B Trading" },
  { href: "/#trading", label: "Platform" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo → Introduction */}
          <Link href="/#introduction" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-[17px] font-bold tracking-tight text-foreground">
              VPP <span className="text-primary">Energy</span>
            </span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Auth buttons */}
          <div className="hidden sm:flex items-center gap-2">
            <Link
              href="/login"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "border-border text-foreground hover:bg-slate-50"
              )}
            >
              Login
            </Link>
            <Link
              href="/register"
              className={cn(buttonVariants(), "shadow-sm")}
            >
              Register
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="sm:hidden p-2 rounded-md text-muted-foreground hover:text-foreground"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="sm:hidden border-t border-border bg-white px-4 py-4 flex flex-col gap-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground py-1"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex gap-2 mt-2">
            <Link href="/login" className={cn(buttonVariants({ variant: "outline" }), "flex-1 justify-center")}>
              Login
            </Link>
            <Link href="/register" className={cn(buttonVariants(), "flex-1 justify-center")}>
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
