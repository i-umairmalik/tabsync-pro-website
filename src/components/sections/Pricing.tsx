import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/Section";
import { fadeUp } from "@/lib/animations";
import { cn } from "@/lib/utils";

const plans = [
  {
    tier: "Free",
    price: 0,
    period: "",
    badge: null,
    desc: "Perfect for individual developers getting started.",
    features: ["Up to 3 devices", "10 collections", "500 tabs total", "Basic sync (5 min delay)", "Community support"],
    cta: "Start free",
    highlight: false,
  },
  {
    tier: "Pro",
    price: 9,
    period: "/mo",
    badge: "Most popular",
    desc: "For power users who live in their browser.",
    features: ["Unlimited devices", "Unlimited collections", "Unlimited tabs", "Real-time sync (<50ms)", "AI focus mode", "Priority support", "Analytics dashboard"],
    cta: "Start 14-day trial",
    highlight: true,
  },
  {
    tier: "Team",
    price: 19,
    period: "/mo per seat",
    badge: null,
    desc: "For engineering teams who share context.",
    features: ["Everything in Pro", "Team workspaces", "Role-based access", "Shared collections", "Audit logs", "SSO / SAML", "Dedicated Slack support"],
    cta: "Contact sales",
    highlight: false,
  },
];

export function Pricing() {
  return (
    <Section id="pricing" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div variants={fadeUp} className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-bold text-primary uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> Pricing
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-4">
            Simple, honest pricing
          </h2>
          <p className="text-slate-400">No hidden fees. No per-seat gotchas. Cancel anytime.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-5">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.tier}
              variants={fadeUp}
              custom={i}
              className={cn(
                "relative p-6 rounded-2xl border transition-all duration-300",
                plan.highlight ? "border-primary/40 shadow-2xl shadow-primary/15" : "border-white/5 hover:border-white/10"
              )}
              style={{
                background: plan.highlight
                  ? "linear-gradient(145deg, #0d2820 0%, #0a1e14 100%)"
                  : "linear-gradient(145deg, #0d1929 0%, #080f1e 100%)",
              }}
            >
              {plan.highlight && (
                <>
                  <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="px-3 py-1 bg-primary text-primary-foreground text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg shadow-primary/30">
                      Most popular
                    </span>
                  </div>
                </>
              )}
              <div className="mb-1">
                <span className="text-sm font-bold text-slate-300 uppercase tracking-widest">{plan.tier}</span>
              </div>
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-4xl font-black text-white">{plan.price === 0 ? "Free" : `$${plan.price}`}</span>
                {plan.period && <span className="text-sm text-slate-400">{plan.period}</span>}
              </div>
              <p className="text-xs text-slate-500 mb-5 leading-relaxed">{plan.desc}</p>
              <ul className="space-y-2.5 mb-6">
                {plan.features.map(f => (
                  <li key={f} className="flex items-center gap-2.5 text-xs text-slate-300">
                    <Check className="w-3.5 h-3.5 shrink-0" style={{ color: plan.highlight ? "#00d4aa" : "#6366f1" }} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link href="/signup">
                <span className={cn(
                  "flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer",
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:opacity-90 shadow-lg shadow-primary/30"
                    : "border border-white/10 text-slate-300 hover:border-white/20 hover:text-white"
                )}>
                  {plan.cta} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
