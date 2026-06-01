import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const browsers = [
  { name: "Chrome",  color: "#4285F4", icon: () => <svg viewBox="0 0 24 24" className="w-5 h-5"><circle cx="12" cy="12" r="4" fill="#4285F4"/><path d="M12 8h8.66a10 10 0 1 0-4.33 13.65L12 16" fill="none" stroke="#4285F4" strokeWidth="2"/></svg> },
  { name: "Firefox", color: "#FF7139", icon: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#FF7139"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg> },
  { name: "Edge",    color: "#0078D4", icon: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#0078D4"><path d="M21.86 17.86C20.5 18.57 19 19 17.38 19c-3.87 0-7.13-2.66-7.82-6.25h11.91a6.01 6.01 0 0 0-3.18-5.87A7.97 7.97 0 0 0 14.5 6C10.36 6 7 9.36 7 13.5 7 18.19 10.81 22 15.5 22c2.45 0 4.67-1 6.26-2.6l.1-.1V17.86z"/></svg> },
  { name: "Safari",  color: "#006CFF", icon: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#006CFF"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.93V16h-2v1.93A8.008 8.008 0 0 1 4.07 11H6V9H4.07A8.008 8.008 0 0 1 11 4.07V6h2V4.07A8.008 8.008 0 0 1 19.93 11H18v2h1.93A8.008 8.008 0 0 1 13 17.93zM12 10l-2 4h4l-2-4z"/></svg> },
  { name: "Brave",   color: "#FB542B", icon: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#FB542B"><path d="M19.87 7.43l.46-1.39-1.39-.92-.93.46L17.08 5H6.92l-.93.58-1.39-.46-.93.93.46 1.39L3.5 8.82v.93l.93 1.39 1.39 3.7 1.86 3.24 2.32 2.32.92 1.39h2.32l.92-1.39 2.32-2.32 1.86-3.24 1.39-3.7.93-1.39v-.93l-1.39-1.39z"/></svg> },
  { name: "Arc",     color: "#FF4F64", icon: () => <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#FF4F64"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.93 0 3.68.76 4.98 1.99L5.99 16.98A7.02 7.02 0 0 1 5 12c0-3.87 3.13-7 7-7zm0 14c-1.93 0-3.68-.76-4.98-1.99l10.99-9.99A7.02 7.02 0 0 1 19 12c0 3.87-3.13 7-7 7z"/></svg> },
];

export function Hero() {
  return (
    <section className="relative pt-28 pb-20 px-6 overflow-hidden">
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Teal glow orb */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] rounded-full opacity-10 pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #00d4aa 0%, transparent 65%)", filter: "blur(60px)" }}
      />
      {/* Indigo glow orb */}
      <div
        className="absolute top-32 right-0 w-80 h-80 rounded-full opacity-8 pointer-events-none"
        style={{ background: "radial-gradient(circle, #6366f1 0%, transparent 70%)", filter: "blur(50px)" }}
      />

      <div className="relative max-w-5xl mx-auto text-center">
        {/* Badge */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={0}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/30 text-[11px] font-semibold text-primary uppercase tracking-widest mb-6"
          style={{ background: "rgba(0,212,170,0.07)" }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
          Now supporting Arc browser · v2.4 released
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={fadeUp} initial="hidden" animate="show" custom={1}
          className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6"
        >
          Your browser tabs,<br />
          <span style={{ background: "linear-gradient(135deg, #00d4aa 0%, #6366f1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            finally in sync.
          </span>
        </motion.h1>

        <motion.p
          variants={fadeUp} initial="hidden" animate="show" custom={2}
          className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10"
        >
          TabSync Pro syncs your browser sessions across every device and teammate in real time.
          Built for developers who live in their browser.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={3}
          className="flex flex-wrap items-center justify-center gap-4 mb-12"
        >
          <Link href="/signup">
            <span className="flex items-center gap-2 px-7 py-3 bg-primary text-primary-foreground text-sm font-bold rounded-xl hover:opacity-90 transition-all cursor-pointer shadow-xl shadow-primary/30">
              Get started free <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
          <a
            href="#how-it-works"
            className="flex items-center gap-2 px-7 py-3 border border-white/10 text-slate-300 text-sm font-semibold rounded-xl hover:border-white/20 hover:text-white transition-all"
            style={{ background: "rgba(255,255,255,0.03)" }}
          >
            <Terminal className="w-4 h-4" /> View docs
          </a>
        </motion.div>

        {/* Browser badges */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={4}
          className="flex items-center justify-center gap-2 flex-wrap mb-16"
        >
          <span className="text-[11px] text-slate-500 mr-2 uppercase tracking-widest">Works on</span>
          {browsers.map(b => (
            <div
              key={b.name}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-white/5 text-[11px] font-medium text-slate-400"
              style={{ background: "rgba(255,255,255,0.03)" }}
            >
              <b.icon /> {b.name}
            </div>
          ))}
        </motion.div>

        {/* Dashboard preview */}
        <motion.div
          variants={fadeUp} initial="hidden" animate="show" custom={5}
          className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
          style={{ boxShadow: "0 0 80px rgba(0,212,170,0.12), 0 40px 80px rgba(0,0,0,0.5)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
          {/* Mock browser chrome */}
          <div className="flex items-center gap-1.5 px-4 py-3" style={{ background: "#0a1628" }}>
            {["#ff5f57", "#febc2e", "#28c840"].map(c => (
              <div key={c} className="w-3 h-3 rounded-full" style={{ background: c }} />
            ))}
            <div className="flex-1 mx-4">
              <div className="mx-auto w-64 h-5 rounded-md text-[10px] text-slate-500 flex items-center justify-center border border-white/5" style={{ background: "#060d18" }}>
                app.tabsyncpro.dev
              </div>
            </div>
          </div>
          {/* Dashboard mockup */}
          <div className="p-5" style={{ background: "linear-gradient(180deg, #0a1628 0%, #060d18 100%)" }}>
            <div className="flex gap-4">
              {/* Sidebar mock */}
              <div className="w-36 shrink-0 space-y-1">
                {["Dashboard", "Collections", "Team Library", "Activity", "Settings"].map((item, i) => (
                  <div
                    key={item}
                    className={cn("px-3 py-2 rounded-lg text-[11px] font-medium flex items-center gap-2", i === 0 ? "bg-primary/15 text-primary" : "text-slate-500")}
                  >
                    <div className="w-3 h-3 rounded-sm bg-current opacity-60" />
                    {item}
                  </div>
                ))}
              </div>
              {/* Main content mock */}
              <div className="flex-1 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] text-primary uppercase tracking-widest mb-0.5 font-bold">Performance Overview</div>
                    <div className="text-lg font-black text-white">Your Workspace</div>
                  </div>
                  <div className="flex gap-5">
                    {[["1,482", "Total Tabs"], ["Live", "Active Sync"], ["05", "Devices"]].map(([v, l]) => (
                      <div key={l} className="text-center">
                        <div className={cn("font-black", v === "Live" ? "text-primary text-sm" : "text-white text-xl")}>{v}</div>
                        <div className="text-[9px] text-slate-500 uppercase tracking-wider">{l}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {["Frontend Dev", "UI/UX Inspo", "Market Analysis"].map((name, i) => (
                    <div key={name} className="p-3 rounded-lg border border-white/5" style={{ background: "#0d1929" }}>
                      <div className="text-[9px] text-slate-600 mb-2 uppercase tracking-wider">Modified {i + 1}d ago</div>
                      <div
                        className="w-6 h-6 rounded-lg mb-2 flex items-center justify-center text-sm"
                        style={{ background: ["#00d4aa20", "#6366f120", "#f9731620"][i] }}
                      >
                        {["⚡", "🎨", "📊"][i]}
                      </div>
                      <div className="text-[11px] font-semibold text-white">{name}</div>
                      <div className="text-[9px] text-slate-500">{[24, 18, 42][i]} tabs</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
