"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Users,
  Megaphone,
  Wallet,
  ChartNoAxesCombined,
  Settings2,
  ArrowUpRight,
} from "lucide-react";

const solutions = [
  {
    icon: ShoppingCart,
    title: "Sales Analytics",
    description:
      "Monitor revenue, orders, product performance and sales trends to identify growth opportunities.",
    tag: "REVENUE INTELLIGENCE",
  },
  {
    icon: Users,
    title: "Customer Analytics",
    description:
      "Understand customer behaviour, retention patterns and audience segments to improve engagement.",
    tag: "CUSTOMER INTELLIGENCE",
  },
  {
    icon: Megaphone,
    title: "Marketing Analytics",
    description:
      "Measure campaign performance, conversion rates and marketing ROI across your channels.",
    tag: "CAMPAIGN INTELLIGENCE",
  },
  {
    icon: Wallet,
    title: "Financial Analytics",
    description:
      "Track financial performance, expenses, profit margins and business growth indicators.",
    tag: "FINANCIAL INTELLIGENCE",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Business Analytics",
    description:
      "Bring essential business metrics together to understand performance from one place.",
    tag: "BUSINESS INTELLIGENCE",
  },
  {
    icon: Settings2,
    title: "Custom Dashboards",
    description:
      "Organize relevant metrics into focused dashboard views for different business needs.",
    tag: "FLEXIBLE ANALYTICS",
  },
];

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="relative scroll-mt-32 overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 max-w-3xl"
        >
          <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Solutions for every business
          </span>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            Analytics built around
            <br />
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              your business.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            From understanding customers to monitoring financial performance,
            Nexora brings the insights that matter into one unified platform.
          </p>
        </motion.div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution, index) => {
            const Icon = solution.icon;

            return (
              <motion.div
                key={solution.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.07 }}
                className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-violet-400/30 hover:bg-white/[0.05]"
              >
                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-violet-400/20 bg-violet-500/10 text-violet-400">
                    <Icon size={26} strokeWidth={1.7} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-600 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                  />
                </div>

                <span className="text-[10px] font-semibold tracking-[0.16em] text-cyan-400">
                  {solution.tag}
                </span>

                <h3 className="mb-3 mt-3 text-xl font-semibold text-white">
                  {solution.title}
                </h3>

                <p className="text-sm leading-7 text-slate-400">
                  {solution.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-14 rounded-2xl border border-violet-400/15 bg-gradient-to-r from-violet-500/[0.10] to-cyan-500/[0.06] p-8 text-center md:p-12">
          <h3 className="text-2xl font-semibold text-white md:text-3xl">
            Your data. One unified perspective.
          </h3>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            Bring your business metrics together and discover what your data
            can tell you.
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-slate-600">
          Illustrative demo data shown for demonstration purposes only.
        </p>
      </div>
    </section>
  );
}