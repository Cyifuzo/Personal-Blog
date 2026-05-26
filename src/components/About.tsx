import React from "react";
import { useApp } from "../context/AppContext";
import { Compass, Sparkles, Code, Cpu } from "lucide-react";
import { motion } from "motion/react";

export const About: React.FC = () => {
  const { t } = useApp();

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-white dark:bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-pink-100 text-pink-700 dark:bg-purple-950/60 dark:text-purple-300 mb-3"
          >
            {t("aboutTitle")}
          </motion.div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t("aboutSubtitle")}
          </h2>
          <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mt-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Aesthetic Quote or Image (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="p-8 rounded-2xl bg-gradient-to-tr from-pink-500/10 via-purple-500/5 to-transparent border border-pink-100 dark:border-purple-950/40 relative group"
            >
              <div className="absolute top-4 right-4 text-pink-300 dark:text-pink-800 pointer-events-none group-hover:scale-110 transition-transform duration-300">
                <Compass className="w-10 h-10" />
              </div>
              
              <blockquote className="font-serif italic text-lg md:text-xl text-zinc-700 dark:text-zinc-300 leading-relaxed text-left">
                {t("aboutPassiveQuote")}
              </blockquote>
              
              <div className="mt-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-400 to-purple-400 flex items-center justify-center text-white font-display font-semibold text-sm">
                  CA
                </div>
                <div className="text-left">
                  <div className="font-sans font-semibold text-sm text-zinc-800 dark:text-zinc-200">
                    Cyifuzo Anabelle
                  </div>
                  <div className="font-sans text-xs text-zinc-400">
                    Creator & Tech Craftsman
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Micro bento highlights */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-left">
                <Code className="w-5 h-5 text-purple-500 mb-2" />
                <h4 className="font-display font-semibold text-sm text-zinc-800 dark:text-zinc-100">Clean Code</h4>
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-1">Modular TypeScript, pure hooks.</p>
              </div>
              <div className="p-4 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/50 dark:bg-zinc-900/40 text-left">
                <Cpu className="w-5 h-5 text-pink-500 mb-2" />
                <h4 className="font-display font-semibold text-sm text-zinc-800 dark:text-zinc-100">Hot Tech</h4>
                <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 mt-1">AI prompts & Web3 solutions.</p>
              </div>
            </div>
          </div>

          {/* Detailed Paragraph Text (7 Cols) */}
          <div className="lg:col-span-12 xl:col-span-7 flex flex-col gap-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <h3 className="font-display font-bold text-2xl text-zinc-800 dark:text-zinc-100 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-pink-400" />
                Crafting Aesthetic, High-Power Architecture
              </h3>
              
              <p className="font-sans text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t("aboutParagraph1")}
              </p>

              <p className="font-sans text-base text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {t("aboutParagraph2")}
              </p>
            </motion.div>

            {/* Values / Traits Bullet List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-pink-50 dark:border-zinc-900">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-pink-100 dark:bg-purple-950 text-pink-600 dark:text-purple-300 flex items-center justify-center text-xs font-bold">✓</span>
                <div>
                  <h5 className="font-display font-semibold text-sm text-zinc-800 dark:text-zinc-200">Visually Driven Prototyping</h5>
                  <p className="font-sans text-xs text-zinc-500">Every grid alignment matters.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-950 text-purple-600 dark:text-purple-300 flex items-center justify-center text-xs font-bold">✓</span>
                <div>
                  <h5 className="font-display font-semibold text-sm text-zinc-800 dark:text-zinc-200">Next-Generation Systems</h5>
                  <p className="font-sans text-xs text-zinc-500">Expertise in Blockchain & ML layers.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-100 dark:bg-purple-950 text-indigo-600 dark:text-purple-300 flex items-center justify-center text-xs font-bold">✓</span>
                <div>
                  <h5 className="font-display font-semibold text-sm text-zinc-800 dark:text-zinc-200">Clean Relational Schemas</h5>
                  <p className="font-sans text-xs text-zinc-500">Optimized databases and fast transactions.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-rose-100 dark:bg-purple-950 text-rose-600 dark:text-purple-300 flex items-center justify-center text-xs font-bold">✓</span>
                <div>
                  <h5 className="font-display font-semibold text-sm text-zinc-800 dark:text-zinc-200">Empathy-Centered UI</h5>
                  <p className="font-sans text-xs text-zinc-500">Soft structures that support users.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
