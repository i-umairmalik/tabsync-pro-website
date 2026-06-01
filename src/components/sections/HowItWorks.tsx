import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

const steps = [
  {
    num: "01",
    title: "Install the extension",
    desc: "One-click install from Chrome Web Store, Firefox Add-ons, or Edge Extensions. Takes 30 seconds.",
    code: "# Or install via CLI\nnpx tabsync install --browser chrome",
  },
  {
    num: "02",
    title: "Sign in & create a workspace",
    desc: "Sign in with GitHub, Google, or email. Your first workspace is created automatically.",
    code: "# Connect your account\ntabsync auth login --provider github",
  },
  {
    num: "03",
    title: "Sync & collaborate",
    desc: "Tabs sync instantly. Invite your team, create collections, and start sharing research.",
    code: "# Share a collection\ntabsync share --collection frontend-dev --team",
  },
];

export function HowItWorks() {
  return (
    <Section id="how-it-works" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> How it works
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Up and running in 3 minutes
          </h2>
        </motion.div>

        <div className="space-y-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeUp}
              custom={i}
              className="grid md:grid-cols-2 gap-6 p-6 rounded-2xl border border-white/5"
              style={{ background: "linear-gradient(145deg, #0d1929 0%, #080f1e 100%)" }}
            >
              <div className="flex gap-5">
                <div
                  className="text-4xl font-black shrink-0"
                  style={{ color: "#00d4aa20", WebkitTextStroke: "1px #00d4aa40" }}
                >
                  {step.num}
                </div>
                <div className="pt-1">
                  <h3 className="font-bold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
              <div className="rounded-xl overflow-hidden border border-white/5" style={{ background: "#060d18" }}>
                <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/5">
                  <Terminal className="w-3 h-3 text-slate-500" />
                  <span className="text-[10px] text-slate-500 font-mono">terminal</span>
                </div>
                <pre className="p-3 text-[11px] font-mono text-primary leading-relaxed overflow-x-auto">
                  {step.code}
                </pre>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
