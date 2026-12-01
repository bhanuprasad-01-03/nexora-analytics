"use client";

import { motion } from "framer-motion";
import {
  Target,
  Eye,
  ShieldCheck,
  Zap,
  ArrowUpRight,
} from "lucide-react";

const values = [
  {
    icon: Target,
    title: "Our Mission",
    description:
      "Make business intelligence accessible by transforming complex information into clear, useful insights.",
  },
  {
    icon: Eye,
    title: "Our Vision",
    description:
      "Create a world where every business can make confident decisions backed by meaningful data.",
  },
  {
    icon: ShieldCheck,
    title: "Clarity & Trust",
    description:
      "Present business information through transparent metrics, understandable reports and organized dashboards.",
  },
  {
    icon: Zap,
    title: "Innovation",
    description:
      "Build intuitive analytics experiences that help teams understand performance and discover opportunities.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute right-0 top-20 h-96 w-96 rounded-full bg-cyan-500/[0.07] blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2">
              <span className="h-2 w-2 rounded-full bg-cyan-400" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                About Nexora
              </span>
            </div>

            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
              Intelligence that
              <br />
              moves businesses
              <br />
              <span className="gradient-text">forward.</span>
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 md:text-lg">
              Businesses generate enormous amounts of data every day.
              But information only becomes valuable when it leads to
              understanding and action.
            </p>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-400">
              Nexora is designed to bring business information together,
              simplify performance analysis and help teams turn numbers
              into meaningful decisions.
            </p>

            <a
              href="#contact"
              className="mt-9 inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 px-6 py-4 text-sm font-semibold text-white transition-all hover:shadow-lg hover:shadow-violet-500/25"
            >
              Let's Connect
              <ArrowUpRight size={17} />
            </a>
          </motion.div>

          {/* Right values */}
          <div className="grid gap-4 sm:grid-cols-2">
            {values.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group rounded-2xl border border-white/[0.08] bg-white/[0.025] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet-400/30 hover:bg-white/[0.05]"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/20 bg-violet-500/10 text-violet-400">
                    <Icon size={23} />
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>

        </div>

        {/* Bottom statement */}
        <div className="mt-24 border-t border-white/[0.08] pt-10 text-center">
          <p className="text-2xl font-semibold text-white md:text-3xl">
            Better data. <span className="gradient-text">Better decisions.</span>
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Nexora — Turn Data Into Decisions.
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-slate-600">
          Illustrative demo data shown for demonstration purposes only.
        </p>

      </div>
    </section>
  );
}