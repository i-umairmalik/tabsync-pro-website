import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, GitBranch } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

export function CTABanner() {
  return (
    <Section className="py-24 px-6">
      <motion.div
        variants={fadeUp}
        className="max-w-3xl mx-auto text-center relative overflow-hidden rounded-3xl border border-primary/20 p-12"
        style={{ background: "linear-gradient(135deg, #0d2820 0%, #0d1929 50%, #0a1220 100%)" }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        <div
          className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full opacity-15 pointer-events-none"
          style={{ background: "radial-gradient(ellipse, #00d4aa 0%, transparent 70%)", filter: "blur(30px)" }}
        />
        <div className="relative">
          <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> Free to start
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Ready to sync smarter?
          </h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">
            Join 50,000+ developers. No credit card. Free forever plan available.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup">
              <span className="flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer shadow-xl shadow-primary/30">
                Start free <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <a
              href="https://github.com"
              className="flex items-center gap-2 px-6 py-3 border border-white/10 text-slate-300 text-sm font-semibold rounded-xl hover:border-white/20 hover:text-white transition-all"
            >
              <GitBranch className="w-4 h-4" /> Star on GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </Section>
  );
}
