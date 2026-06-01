import { Zap, GitBranch, MessageSquare, BookOpen, ExternalLink } from "lucide-react";

const columns = [
  { title: "Product",    links: ["Features", "Pricing", "Changelog", "Roadmap", "Status"] },
  { title: "Developers", links: ["Documentation", "API Reference", "CLI", "Open Source", "SDK"] },
  { title: "Company",    links: ["About", "Blog", "Careers", "Privacy", "Terms"] },
];

export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-12" style={{ background: "#040a14" }}>
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-5 gap-8 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-extrabold text-white text-sm">TabSync Pro</span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs mb-4">
              Real-time browser tab sync for developers and teams. Built with privacy first.
            </p>
            <div className="flex gap-3">
              {[GitBranch, MessageSquare, BookOpen, ExternalLink].map((Icon, i) => (
                <button
                  key={i}
                  className="w-8 h-8 rounded-lg border border-white/5 flex items-center justify-center text-slate-500 hover:text-white hover:border-white/15 transition-all"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {columns.map(col => (
            <div key={col.title}>
              <div className="text-[11px] font-bold text-white uppercase tracking-widest mb-4">{col.title}</div>
              <ul className="space-y-2.5">
                {col.links.map(l => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-500 hover:text-slate-300 transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-white/5 gap-4">
          <p className="text-[11px] text-slate-600">© 2025 TabSync Pro. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-[11px] text-slate-600">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
