import { motion } from "framer-motion";
import { Star, Package, MessageSquare, Globe, Code2 } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

const metrics = [
  { platform: "GitHub",     metric: "3.2k",  label: "Stars",             icon: Star,         color: "#f1c40f" },
  { platform: "npm",        metric: "48k",   label: "Weekly downloads",  icon: Package,      color: "#CB3837" },
  { platform: "Discord",    metric: "2.1k",  label: "Community members", icon: MessageSquare, color: "#5865F2" },
  { platform: "Extensions", metric: "50k+",  label: "Active installs",   icon: Globe,        color: "#00d4aa" },
];

export function DeveloperCommunity() {
  return (
    <Section className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Developer community
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight mb-4">Built in the open</h2>
          <p className="text-slate-400 max-w-lg mx-auto">
            The core is open source. We build in public, ship fast, and listen to every GitHub issue.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {metrics.map((item, i) => (
            <motion.div
              key={item.platform}
              variants={fadeUp}
              custom={i}
              className="p-5 rounded-2xl border border-white/5 text-center hover:border-white/10 transition-colors"
              style={{ background: "linear-gradient(145deg, #0d1929 0%, #080f1e 100%)" }}
            >
              <item.icon className="w-6 h-6 mx-auto mb-2" style={{ color: item.color }} />
              <div className="text-2xl font-black text-white mb-0.5">{item.metric}</div>
              <div className="text-[10px] text-slate-500 uppercase tracking-wider">{item.label}</div>
              <div className="text-[10px] text-slate-600 mt-0.5">{item.platform}</div>
            </motion.div>
          ))}
        </div>

        {/* Code snippet */}
        <motion.div
          variants={fadeUp}
          className="rounded-2xl border border-white/5 overflow-hidden"
          style={{ background: "#060d18" }}
        >
          <div className="flex items-center justify-between px-5 py-3 border-b border-white/5">
            <div className="flex items-center gap-2">
              <Code2 className="w-4 h-4 text-primary" />
              <span className="text-[11px] text-slate-400 font-mono font-medium">tabsync-sdk · JavaScript / TypeScript</span>
            </div>
            <span className="text-[10px] text-slate-600 px-2 py-0.5 rounded border border-white/5">MIT License</span>
          </div>
          <pre className="p-5 text-[12px] font-mono leading-relaxed overflow-x-auto">
            <span className="text-slate-500">{"// Install\n"}</span>
            <span className="text-primary">{"npm install "}</span>
            <span className="text-white">{"@tabsync/sdk\n\n"}</span>
            <span className="text-slate-500">{"// Initialize\n"}</span>
            <span className="text-blue-400">{"import "}</span>
            <span className="text-white">{"{ TabSync } "}</span>
            <span className="text-blue-400">{"from "}</span>
            <span className="text-yellow-300">{"'@tabsync/sdk'\n"}</span>
            <span className="text-blue-400">{"\nconst "}</span>
            <span className="text-white">{"sync "}</span>
            <span className="text-blue-400">{"= new "}</span>
            <span className="text-primary">{"TabSync"}</span>
            <span className="text-white">{"({ apiKey: "}</span>
            <span className="text-yellow-300">{"process.env.TABSYNC_KEY"}</span>
            <span className="text-white">{"  })\n\n"}</span>
            <span className="text-slate-500">{"// Sync a collection\n"}</span>
            <span className="text-blue-400">{"await "}</span>
            <span className="text-white">{"sync."}</span>
            <span className="text-primary">{"collections"}</span>
            <span className="text-white">{"."}</span>
            <span className="text-yellow-300">{"push"}</span>
            <span className="text-white">{"({ name: "}</span>
            <span className="text-yellow-300">{"'frontend-dev'"}</span>
            <span className="text-white">{", tabs: currentTabs })"}</span>
          </pre>
        </motion.div>
      </div>
    </Section>
  );
}
