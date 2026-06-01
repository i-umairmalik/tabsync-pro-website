import { motion } from "framer-motion";
import { RefreshCw, FolderOpen, Shield, Users, Activity, Cpu } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

const features = [
  { icon: RefreshCw, title: "Real-time Sync",         desc: "Tabs sync across every browser and device in under 50ms. No manual refresh, no stale state.",                                      color: "#00d4aa" },
  { icon: FolderOpen, title: "Smart Collections",      desc: "Group, label, and share tab sets with your team. Build workflows around how you actually work.",                                    color: "#6366f1" },
  { icon: Shield,     title: "End-to-End Encrypted",   desc: "Your browsing data never leaves your control. Zero-knowledge architecture — we can't read your tabs.",                             color: "#f97316" },
  { icon: Users,      title: "Team Workspaces",        desc: "Shared collections, role-based permissions, and real-time collaboration for entire engineering teams.",                             color: "#ec4899" },
  { icon: Activity,   title: "Sync Analytics",         desc: "Live velocity metrics, storage breakdown, and device health monitoring in a single dashboard.",                                    color: "#00d4aa" },
  { icon: Cpu,        title: "AI Focus Mode",          desc: "TabSync learns your work patterns and intelligently groups sessions for peak productivity.",                                       color: "#6366f1" },
];

export function Features() {
  return (
    <Section id="features" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Features
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Built for how developers actually work
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Not another bookmark manager. A live, collaborative layer on top of your browser.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              variants={fadeUp}
              custom={i}
              className="group p-6 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300 cursor-default relative overflow-hidden"
              style={{ background: "linear-gradient(145deg, #0d1929 0%, #080f1e 100%)" }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: `linear-gradient(90deg, transparent, ${f.color}60, transparent)` }}
              />
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: f.color + "18", border: `1px solid ${f.color}35` }}
              >
                <f.icon className="w-5 h-5" style={{ color: f.color }} />
              </div>
              <h3 className="font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
