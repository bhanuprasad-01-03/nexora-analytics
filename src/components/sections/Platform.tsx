"use client";

import { motion } from "framer-motion";
import {
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Lightbulb,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const workflow = [
  {
    number: "01",
    icon: Database,
    title: "Connect Your Data",
    description:
      "Bring together your business data from sales, customers, marketing and financial sources in one centralized workspace.",
    features: ["Unified data sources", "Structured data management"],
    color: "violet",
  },
  {
    number: "02",
    icon: BrainCircuit,
    title: "Analyze Performance",
    description:
      "Transform raw information into meaningful metrics through organized data processing and analytical insights.",
    features: ["Performance analysis", "Trend identification"],
    color: "cyan",
  },
  {
    number: "03",
    icon: ChartNoAxesCombined,
    title: "Visualize Insights",
    description:
      "Explore your business performance through interactive dashboards, visual reports and real-time metric views.",
    features: ["Interactive dashboards", "Visual reports"],
    color: "violet",
  },
  {
    number: "04",
    icon: Lightbulb,
    title: "Make Better Decisions",
    description:
      "Use clear business insights to identify opportunities, understand challenges and make informed decisions.",
    features: ["Actionable insights", "Data-driven decisions"],
    color: "cyan",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function Platform() {
  return (
    <section
  id="platform"
  className="relative scroll-mt-32 overflow-hidden px-6 py-28 md:px-12 lg:px-20"
>
 
      {/* Background decoration */}
      <div className="pointer-events-none absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 rounded-full bg-violet-600/10 blur-[130px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-20 max-w-3xl text-center"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
              The Nexora Platform
            </span>
          </div>

          <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
            From scattered data
            <br />
            to{" "}
            <span className="bg-gradient-to-r from-violet-400 to-cyan-400 bg-clip-text text-transparent">
              smarter decisions.
            </span>
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400 md:text-lg">
            Nexora brings your business information together and turns complex
            data into clear, actionable insights through one unified analytics
            platform.
          </p>
        </motion.div>

        {/* Workflow cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {workflow.map((item) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.number}
                variants={cardVariants}
                className="group relative rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-violet-400/30 hover:bg-white/[0.05]"
              >
                {/* Card number */}
                <div className="mb-9 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-widest text-slate-500">
                    {item.number}
                  </span>

                  <ArrowUpRight
                    size={19}
                    className="text-slate-600 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-400"
                  />
                </div>

                {/* Icon */}
                <div
                  className={`mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border ${
                    item.color === "violet"
                      ? "border-violet-400/20 bg-violet-500/10 text-violet-400"
                      : "border-cyan-400/20 bg-cyan-500/10 text-cyan-400"
                  }`}
                >
                  <Icon size={27} strokeWidth={1.7} />
                </div>

                {/* Content */}
                <h3 className="mb-4 text-xl font-semibold text-white">
                  {item.title}
                </h3>

                <p className="min-h-[120px] text-sm leading-7 text-slate-400">
                  {item.description}
                </p>

                {/* Features */}
                <div className="mt-7 space-y-3 border-t border-white/[0.08] pt-6">
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-2 text-xs text-slate-300"
                    >
                      <CheckCircle2
                        size={15}
                        className="shrink-0 text-cyan-400"
                      />
                      {feature}
                    </div>
                  ))}
                </div>

                {/* Bottom glow */}
                <div className="absolute bottom-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-violet-500/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col items-center justify-center gap-3 text-center md:flex-row"
        >
          <span className="text-sm text-slate-400">
            One platform. Four steps. A clearer view of your business.
          </span>

          <span className="hidden h-1 w-1 rounded-full bg-violet-400 md:block" />

          <span className="text-sm font-medium text-cyan-400">
            Turn Data Into Decisions.
          </span>
        </motion.div>

        <p className="mt-8 text-center text-xs text-slate-600">
          Illustrative demo data shown for demonstration purposes only.
        </p>

      </div>
    </section>
  );
}