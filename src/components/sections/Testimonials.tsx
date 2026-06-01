import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";

const testimonials = [
  { name: "Alex Rivera",    role: "Staff Engineer",    company: "Stripe",       avatar: "AR", color: "#6366f1", stars: 5, text: "TabSync Pro is the missing link in our dev toolchain. Our team stops wasting time saying 'which version of the design doc were you looking at?' It's just always in sync." },
  { name: "Priya Nair",     role: "Frontend Lead",     company: "Linear",       avatar: "PN", color: "#00d4aa", stars: 5, text: "The AI focus mode is genuinely impressive. It grouped my 47 open research tabs into 4 logical sessions before I even asked. I use it every morning now." },
  { name: "James Kowalski", role: "Senior SWE",        company: "Vercel",       avatar: "JK", color: "#f97316", stars: 5, text: "Real-time sync under 50ms is not marketing fluff — I tested it. Works on Chrome, Firefox, and Brave simultaneously. Zero conflicts." },
  { name: "Soo-Jin Park",   role: "DevEx Engineer",    company: "Shopify",      avatar: "SP", color: "#ec4899", stars: 5, text: "We onboarded our entire 12-person frontend team in one afternoon. The shared collections feature replaced 3 Notion pages we were maintaining manually." },
  { name: "Dmitri Volkov",  role: "Open Source Dev",   company: "OSS contributor", avatar: "DV", color: "#6366f1", stars: 5, text: "I keep 200+ tabs open researching open source projects. TabSync's collections finally gave that chaos structure. The GitHub integration is chef's kiss." },
  { name: "Mei Chen",       role: "Tech Lead",         company: "Figma",        avatar: "MC", color: "#00d4aa", stars: 5, text: "E2E encryption was the dealbreaker for us. Our security team approved it in a day because the zero-knowledge architecture is clearly documented and verifiable." },
];

export function Testimonials() {
  return (
    <Section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Testimonials
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Loved by developers
          </h2>
          <p className="text-slate-400">What engineers at top companies are saying.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              variants={fadeUp}
              custom={i}
              className="p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-all duration-300"
              style={{ background: "linear-gradient(145deg, #0d1929 0%, #080f1e 100%)" }}
            >
              <div className="flex gap-0.5 mb-4">
                {[...Array(t.stars)].map((_, j) => (
                  <Star key={j} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5 italic">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white text-[10px] font-bold shrink-0"
                  style={{ background: `linear-gradient(135deg, ${t.color}cc, ${t.color}66)` }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-xs font-bold text-white">{t.name}</div>
                  <div className="text-[10px] text-slate-500">{t.role} · {t.company}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
