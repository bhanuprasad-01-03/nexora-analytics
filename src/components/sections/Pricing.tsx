"use client";

import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";

const plans = [
  {
    name: "Starter",
    description: "For small businesses getting started with analytics.",
    price: "Free",
    period: "forever",
    features: [
      "Basic business dashboard",
      "Sales performance overview",
      "Customer insights",
      "Monthly reports",
      "1 workspace",
    ],
    popular: false,
  },
  {
    name: "Professional",
    description: "For growing businesses that need deeper insights.",
    price: "₹1,999",
    period: "per month",
    features: [
      "Everything in Starter",
      "Advanced sales analytics",
      "Customer segmentation",
      "Marketing performance",
      "Custom dashboards",
      "Priority support",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    description: "For teams requiring flexible analytics solutions.",
    price: "Custom",
    period: "contact us",
    features: [
      "Everything in Professional",
      "Advanced financial analytics",
      "Multiple workspaces",
      "Custom integrations",
      "Dedicated support",
      "Tailored reporting",
    ],
    popular: false,
  },
];

export default function Pricing() {
  return (
    <section
      id="pricing"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        <div className="mx-auto mb-16 max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Simple & Transparent
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Plans that grow with
            <br />
            <span className="gradient-text">your business.</span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 md:text-lg">
            Choose the analytics experience that fits your business.
            Start simple and scale as your needs evolve.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className={`relative flex flex-col rounded-3xl border p-8 ${
                plan.popular
                  ? "border-violet-400/50 bg-violet-500/[0.08] shadow-[0_0_50px_rgba(139,92,246,0.12)]"
                  : "border-white/[0.08] bg-white/[0.025]"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 px-4 py-1.5 text-xs font-bold text-white">
                  MOST POPULAR
                </div>
              )}

              <h3 className="text-xl font-semibold text-white">
                {plan.name}
              </h3>

              <p className="mt-3 min-h-[52px] text-sm leading-6 text-slate-400">
                {plan.description}
              </p>

              <div className="my-8">
                <span className="text-4xl font-bold tracking-tight text-white">
                  {plan.price}
                </span>
                <span className="ml-2 text-sm text-slate-500">
                  {plan.period}
                </span>
              </div>

              <div className="mb-8 h-px bg-white/[0.08]" />

              <p className="mb-6 text-sm font-semibold text-white">
                What's included
              </p>

              <div className="flex-1 space-y-4">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-3 text-sm text-slate-300"
                  >
                    <Check
                      size={17}
                      className="shrink-0 text-cyan-400"
                    />
                    {feature}
                  </div>
                ))}
              </div>

              <a
                href="#contact"
                className={`mt-10 flex items-center justify-center gap-2 rounded-xl px-5 py-4 text-sm font-semibold transition-all duration-300 ${
                  plan.popular
                    ? "bg-gradient-to-r from-violet-600 to-purple-500 text-white hover:shadow-lg hover:shadow-violet-500/25"
                    : "border border-white/10 bg-white/[0.04] text-white hover:border-violet-400/40 hover:bg-white/[0.08]"
                }`}
              >
                {plan.name === "Enterprise"
                  ? "Contact Sales"
                  : "Get Started"}
                <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-slate-500">
          Illustrative prototype pricing. Plans and features are subject to change.
        </p>
      </div>
    </section>
  );
}