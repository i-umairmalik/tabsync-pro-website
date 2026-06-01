import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

const faqs = [
  { q: "Is TabSync Pro open source?",              a: "The browser extension and core sync engine are open source under MIT. The hosted backend and AI features are proprietary. You can self-host the sync server for full data control." },
  { q: "How does the end-to-end encryption work?", a: "Your tab data is encrypted client-side using AES-256 before it ever leaves your browser. We hold zero decryption keys — even if our servers were compromised, your data is unreadable." },
  { q: "Does it work with company VPNs and firewalls?", a: "Yes. TabSync uses standard WebSocket over HTTPS (port 443). It works on corporate networks, VPNs, and strict firewall environments without any special configuration." },
  { q: "Can I self-host the backend?",             a: "Absolutely. The full sync server is available as a Docker image. Point the extension to your own endpoint via the settings panel. Full documentation at docs.tabsyncpro.dev." },
  { q: "How is Team pricing calculated?",          a: "Team is $19/month per seat. You only pay for active users — inactive seats are automatically paused after 30 days of inactivity and don't count toward billing." },
  { q: "What data do you store?",                  a: "Only encrypted tab metadata (URL, title, favicon hash) and collection structure. We never store page content, passwords, form data, or cookies. Full data policy at tabsyncpro.dev/privacy." },
  { q: "Is there a CLI?",                          a: "Yes — `npx tabsync` gives you full control from the terminal. Manage collections, export data, switch workspaces, and automate sync via CI/CD hooks. Works on macOS, Linux, and Windows." },
  { q: "What happens if I exceed the free plan limits?", a: "You'll get a grace period with notifications before anything is throttled. We never delete your data without explicit action. Upgrading is instant and retroactively covers your existing usage." },
];

function FAQItem({ q, a, i }: { q: string; a: string; i: number }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      custom={i}
      className="border border-white/5 rounded-xl overflow-hidden"
      style={{ background: "rgba(13,25,41,0.6)" }}
    >
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-center justify-between px-6 py-4 text-left gap-4 group"
      >
        <span className="text-sm font-semibold text-white group-hover:text-primary transition-colors">{q}</span>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="shrink-0">
          <ChevronDown className="w-4 h-4 text-slate-400" />
        </motion.div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-5 text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-3">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function FAQ() {
  return (
    <Section id="faq" className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> FAQ
          </div>
          <h2 className="text-4xl font-black text-white tracking-tight mb-4">
            Everything you need to know
          </h2>
          <p className="text-slate-400">
            Can't find an answer?{" "}
            <a href="mailto:hello@tabsyncpro.dev" className="text-primary hover:underline">
              Email us
            </a>.
          </p>
        </motion.div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} i={i} />
          ))}
        </div>
      </div>
    </Section>
  );
}
