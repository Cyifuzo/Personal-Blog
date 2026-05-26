import React from "react";
import { useApp } from "../context/AppContext";
import { ArrowRight, MessageSquare, Terminal, Heart, Sparkles, Layers } from "lucide-react";
import { motion } from "motion/react";

export const Hero: React.FC = () => {
  const { t } = useApp();

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 flex items-center overflow-hidden bg-gradient-to-b from-rose-50/20 via-pink-50/20 to-transparent dark:from-purple-950/10 dark:via-zinc-950 dark:to-zinc-950"
    >
      {/* Visual Ambient Decorative Blobs */}
      <div className="absolute top-1/4 left-1/10 w-72 h-72 md:w-96 md:h-96 rounded-full bg-pink-200/40 dark:bg-pink-900/10 filter blur-3xl -z-10 animate-pulse-slow"></div>
      <div className="absolute top-1/3 right-1/10 w-80 h-80 md:w-96 md:h-96 rounded-full bg-purple-200/40 dark:bg-purple-900/10 filter blur-3xl -z-10 animate-float" style={{ animationDelay: "2s" }}></div>
      <div className="absolute bottom-1/10 left-1/3 w-64 h-64 md:w-80 md:h-80 rounded-full bg-rose-200/30 dark:bg-rose-900/5 filter blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Hero Copy (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
          {/* Aesthetic Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-pink-200/60 bg-pink-50/35 dark:border-purple-900/40 dark:bg-purple-950/35"
          >
            <Sparkles className="w-4.5 h-4.5 text-pink-500 dark:text-pink-300" />
            <span className="font-sans text-xs font-semibold tracking-wider uppercase text-pink-700 dark:text-pink-300">
              {t("heroSubtitle")}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex flex-col gap-2"
          >
            <h1 className="font-display font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight text-zinc-900 dark:text-zinc-50 leading-tight">
              {t("heroGreeting")}
            </h1>
            <p className="font-display font-medium text-lg md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-pink-400 dark:via-purple-300 dark:to-indigo-300">
              Innovative Developer, Dynamic Creator
            </p>
          </motion.div>

          {/* Intro Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-sans text-base md:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-2xl"
          >
            {t("heroIntro")}
          </motion.p>

          {/* Call To Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 mt-2"
          >
            <button
              onClick={() => handleScrollTo("projects")}
              className="group flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:to-indigo-600 text-white shadow-md shadow-pink-200/35 dark:shadow-none hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5 pointer-events-auto cursor-pointer"
            >
              <span>{t("heroBtnWork")}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo("contact")}
              className="flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 hover:border-pink-300 hover:bg-pink-50/10 dark:hover:border-purple-900 transition-all duration-300 transform hover:-translate-y-0.5 pointer-events-auto cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-pink-400 dark:text-pink-300" />
              <span>{t("heroBtnContact")}</span>
            </button>
          </motion.div>
        </div>

        {/* Hero Interactive Code Mockup (5 Cols) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, rotate: 1 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="lg:col-span-5 relative flex justify-center w-full"
        >
          {/* Aesthetic Glow backing the card */}
          <div className="absolute inset-0 bg-gradient-to-r from-pink-300 to-purple-300 dark:from-pink-900/20 dark:to-purple-900/20 rounded-3xl blur-2xl opacity-40 -z-10 animate-pulse-slow"></div>

          {/* High Fidelity Portfolio Card */}
          <div className="w-full max-w-md rounded-2xl border border-pink-100/80 bg-white/80 dark:border-zinc-800 dark:bg-zinc-950/80 shadow-2xl backdrop-blur-md overflow-hidden p-6 relative">
            
            {/* Window control circles */}
            <div className="flex items-center justify-between border-b border-pink-50 dark:border-zinc-900 pb-4 mb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-pink-300"></div>
                <div className="w-3 h-3 rounded-full bg-purple-300"></div>
                <div className="w-3 h-3 rounded-full bg-blue-300"></div>
              </div>
              <div className="flex items-center gap-1">
                <Terminal className="w-3.5 h-3.5 text-zinc-400" />
                <span className="font-mono text-11px text-zinc-400 uppercase tracking-widest">
                  anabelle.sh
                </span>
              </div>
            </div>

            {/* Simulated interactive Terminal code blocks */}
            <div className="font-mono text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed text-left space-y-3">
              <div>
                <span className="text-pink-500 font-semibold">const</span> developer = {"{"}
              </div>
              <div className="pl-4">
                <span className="text-purple-500">name</span>: <span className="text-emerald-500 dark:text-emerald-400">"Cyifuzo Anabelle"</span>,
              </div>
              <div className="pl-4">
                <span className="text-purple-500">role</span>: <span className="text-emerald-500 dark:text-emerald-400">"Full Stack Web Craftsman"</span>,
              </div>
              <div className="pl-4">
                <span className="text-purple-500">passions</span>: [
                <div className="pl-4 text-indigo-500 dark:text-indigo-400">
                  "Aesthetic UI", "Web3", "Machine Learning"
                </div>
                <span className="text-zinc-500">]</span>
              </div>
              <div>{"};"}</div>
              
              <div className="h-px bg-pink-100/40 dark:bg-zinc-900 my-4"></div>

              {/* Live interactive counter block */}
              <div className="p-3.5 rounded-xl bg-pink-50/40 dark:bg-purple-950/20 border border-pink-100/30 dark:border-purple-900/20">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1 text-pink-600 dark:text-pink-300 font-semibold text-11px tracking-wider uppercase">
                    <Layers className="w-3.5 h-3.5" />
                    <span>Focus Metrics</span>
                  </div>
                  <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-300 animate-pulse" />
                </div>
                <div className="grid grid-cols-2 gap-3 text-center pt-1.5">
                  <div className="flex flex-col p-2 bg-white/90 dark:bg-zinc-900/90 rounded-lg border border-pink-100/20 shadow-sm">
                    <span className="font-display font-bold text-lg text-pink-600 dark:text-pink-300">4+</span>
                    <span className="font-sans text-9px text-zinc-500 tracking-wider">LANGUAGES</span>
                  </div>
                  <div className="flex flex-col p-2 bg-white/90 dark:bg-zinc-900/90 rounded-lg border border-pink-100/20 shadow-sm">
                    <span className="font-display font-bold text-lg text-purple-600 dark:text-purple-300">9+</span>
                    <span className="font-sans text-9px text-zinc-500 tracking-wider">CORE SKILLS</span>
                  </div>
                </div>
              </div>

              {/* Beautiful aesthetic terminal prompt line */}
              <div className="flex items-center gap-1.5 pt-2 text-zinc-400 text-10px">
                <span className="text-emerald-500">~</span>
                <span>spirit_loaded_successfully</span>
                <span className="w-1.5 h-3 bg-pink-400 animate-pulse"></span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
