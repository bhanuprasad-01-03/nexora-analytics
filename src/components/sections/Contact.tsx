"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  Send,
  MessageSquare,
} from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/contact`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(form),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }

      setStatus("success");
      setForm({ name: "", email: "", company: "", message: "" });
    } catch (error) {
      setStatus(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="pointer-events-none absolute left-0 top-20 h-96 w-96 rounded-full bg-violet-600/10 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl">

        <div className="mb-16 text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
              Get in Touch
            </span>
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
            Let's build something
            <br />
            <span className="gradient-text">meaningful together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
            Have questions or want to explore how Nexora can help your
            business? Send us a message.
          </p>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">

          <div className="space-y-6">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400">
                <Mail size={23} />
              </div>

              <h3 className="text-lg font-semibold text-white">
                Email Us
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Reach out to discuss your analytics requirements and
                business goals.
              </p>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.025] p-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                <MapPin size={23} />
              </div>

              <h3 className="text-lg font-semibold text-white">
                Our Approach
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-400">
                Understand your data, uncover insights and make
                better-informed business decisions.
              </p>
            </div>

            <div className="rounded-2xl border border-violet-400/20 bg-violet-500/[0.07] p-8">
              <MessageSquare className="mb-4 text-violet-400" size={25} />

              <p className="text-lg font-semibold text-white">
                Every great decision starts with a conversation.
              </p>
            </div>
          </div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-white/[0.09] bg-white/[0.025] p-7 md:p-10"
          >
            <h3 className="mb-8 text-2xl font-semibold text-white">
              Send us a message
            </h3>

            <div className="grid gap-6 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Your Name *
                </label>
                <input
                  required
                  maxLength={80}
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="John Doe"
                  className="w-full rounded-xl border border-white/10 bg-[#101225] px-4 py-4 text-sm text-white outline-none transition focus:border-violet-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  placeholder="john@company.com"
                  className="w-full rounded-xl border border-white/10 bg-[#101225] px-4 py-4 text-sm text-white outline-none transition focus:border-violet-400"
                />
              </div>

            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm text-slate-300">
                Company Name
              </label>
              <input
                maxLength={120}
                value={form.company}
                onChange={(e) =>
                  setForm({ ...form, company: e.target.value })
                }
                placeholder="Your company"
                className="w-full rounded-xl border border-white/10 bg-[#101225] px-4 py-4 text-sm text-white outline-none transition focus:border-violet-400"
              />
            </div>

            <div className="mt-6">
              <label className="mb-2 block text-sm text-slate-300">
                Your Message *
              </label>
              <textarea
                required
                minLength={10}
                maxLength={3000}
                rows={5}
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                placeholder="Tell us about your business and what you're looking for..."
                className="w-full resize-none rounded-xl border border-white/10 bg-[#101225] px-4 py-4 text-sm text-white outline-none transition focus:border-violet-400"
              />
            </div>

            {status && (
              <p
                role="status"
                className={`mt-5 text-sm ${
                  status === "success" ? "text-emerald-400" : "text-red-400"
                }`}
              >
                {status === "success"
                  ? "Your message has been sent successfully!"
                  : status}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-purple-500 px-6 py-4 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-violet-500/25 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send Message"}
              <Send size={17} />
            </button>
          </motion.form>

        </div>

        <p className="mt-8 text-center text-xs text-slate-600">
          Illustrative demo data shown for demonstration purposes only.
        </p>
      </div>
    </section>
  );
}