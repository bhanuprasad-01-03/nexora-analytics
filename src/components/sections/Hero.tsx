"use client";

import Link from "next/link";
import { ArrowRight, Play, TrendingUp, Users, BarChart3 } from "lucide-react";
import { motion } from "framer-motion";
import HeroScene from "./HeroScene";

const stats = [
  { icon: TrendingUp, value: "18.5%", label: "Revenue Growth" },
  { icon: Users, value: "2.3K+", label: "Active Customers" },
  { icon: BarChart3, value: "4.8%", label: "Conversion Rate" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden px-5 pb-16 pt-36 md:px-10">
      {/* Background glow */}
      <div className="pointer-events-none absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />
      <div className="pointer-events-none absolute right-0 top-1/3 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="z-10"
        >
          {/* Badge */}
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span className="text-xs font-semibold tracking-[0.15em] text-violet-200">
              BUSINESS INTELLIGENCE PLATFORM
            </span>
          </div>

          {/* Heading */}
          <h1 className="max-w-2xl text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Turn Data Into{" "}
            <span className="gradient-text">Decisions.</span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            Transform scattered business data into meaningful insights.
            Understand your performance, discover opportunities, and make
            smarter decisions with Nexora.
          </p>

          {/* CTA buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="#platform"
              className="group inline-flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-violet-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-violet-500/40"
            >
              Explore Platform
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="#contact"
              className="inline-flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-violet-400/40 hover:bg-white/[0.08]"
            >
              <Play size={16} className="text-cyan-400" />
              Book a Demo
            </Link>
          </div>

          {/* Metrics */}
          <div className="mt-16 grid grid-cols-3 gap-5 border-t border-white/10 pt-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <stat.icon size={19} className="mb-3 text-violet-400" />

                <h3 className="text-xl font-bold text-white md:text-2xl">
                  {stat.value}
                </h3>

                <p className="mt-1 text-xs text-gray-500 md:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
            <div className="col-span-3 mt-4 text-center">
              <p className="text-xs text-slate-600">
                Illustrative demo data shown for demonstration purposes only.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right 3D visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <HeroScene />

        </motion.div>
      </div>

      {/* Bottom gradient divider */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
    </section>
  );
}