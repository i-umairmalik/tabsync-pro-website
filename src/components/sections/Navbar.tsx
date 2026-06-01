import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, GitBranch, Menu, X } from "lucide-react";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5"
      style={{ background: "rgba(10,18,32,0.85)", backdropFilter: "blur(16px)" }}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/">
          <div className="flex items-center gap-2.5 cursor-pointer">
            <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
              <Zap className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-extrabold text-white text-sm">TabSync Pro</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-7">
          {[["Features", "#features"], ["How it works", "#how-it-works"], ["Pricing", "#pricing"], ["Docs", "#faq"]].map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-slate-400 hover:text-white transition-colors font-medium">
              {label}
            </a>
          ))}
          <a
            href="https://github.com"
            className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-white transition-colors font-medium"
          >
            <GitBranch className="w-3.5 h-3.5" /> GitHub
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <Link href="/login">
            <span className="text-sm text-slate-300 hover:text-white cursor-pointer transition-colors font-medium">
              Sign in
            </span>
          </Link>
          <Link href="/signup">
            <span className="flex items-center gap-1.5 px-4 py-1.5 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:opacity-90 transition-opacity cursor-pointer shadow-lg shadow-primary/30">
              Get started free
            </span>
          </Link>
        </div>

        <button onClick={() => setOpen(v => !v)} className="md:hidden text-slate-400 hover:text-white">
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-white/5 px-6 pb-4 space-y-3 pt-3"
            style={{ background: "rgba(10,18,32,0.95)" }}
          >
            {[["Features", "#features"], ["How it works", "#how-it-works"], ["Pricing", "#pricing"]].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="block text-sm text-slate-300 hover:text-white py-1">
                {label}
              </a>
            ))}
            <div className="flex gap-3 pt-2">
              <Link href="/login">
                <span className="text-sm text-slate-300 cursor-pointer">Sign in</span>
              </Link>
              <Link href="/signup">
                <span className="px-3 py-1.5 bg-primary text-primary-foreground text-sm font-bold rounded-lg cursor-pointer">
                  Get started
                </span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
