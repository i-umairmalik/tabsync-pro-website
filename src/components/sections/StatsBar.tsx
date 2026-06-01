import { motion } from "framer-motion";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

const stats = [
  ["50K+", "Active developers"],
  ["99.9%", "Uptime SLA"],
  ["<50ms", "Sync latency"],
  ["6", "Supported browsers"],
];

export function StatsBar() {
  return (
    <Section
      className="py-10 border-y border-white/5"
      style={{ background: "rgba(255,255,255,0.015)" }}
    >
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(([val, label], i) => (
          <motion.div key={label} variants={fadeUp} custom={i} className="text-center">
            <div className="text-3xl font-black text-white mb-1">{val}</div>
            <div className="text-[11px] text-slate-500 uppercase tracking-widest font-medium">{label}</div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
