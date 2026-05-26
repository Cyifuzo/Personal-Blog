import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { skillsList, SkillItem } from "../data/portfolio";
import { Search, Info, HelpCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Skills: React.FC = () => {
  const { t } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const filteredSkills = skillsList.filter(skill =>
    skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t(skill.descKey).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section
      id="skills"
      className="py-24 relative overflow-hidden bg-rose-50/20 via-transparent to-pink-50/10 dark:from-zinc-950 dark:to-zinc-950"
    >
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-purple-200/20 dark:bg-purple-950/10 blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section title */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-pink-100 text-pink-700 dark:bg-purple-950/60 dark:text-purple-300 mb-3"
          >
            {t("navSkills")}
          </motion.div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t("skillsTitle")}
          </h2>
          <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-lg">
            {t("skillsSubtitle")}
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mt-4"></div>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-12 relative">
          <div className="relative">
            <input
              type="text"
              placeholder="Search specific skill..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 rounded-full border border-pink-100 bg-white/70 dark:border-zinc-800 dark:bg-zinc-900/60 text-zinc-800 dark:text-zinc-200 focus:outline-none focus:border-pink-300 dark:focus:border-purple-800 text-sm shadow-sm backdrop-blur-sm transition-all"
            />
            <Search className="w-5 h-5 text-zinc-400 absolute left-4 top-3.5" />
          </div>
          {searchQuery && (
            <div className="absolute right-4 top-3.5 text-xs text-zinc-400">
              Found {filteredSkills.length} matches
            </div>
          )}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              const Icon = skill.iconComponent;
              const isSelected = selectedSkill?.id === skill.id;

              return (
                <motion.div
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => setSelectedSkill(isSelected ? null : skill)}
                  className={`relative p-6 rounded-2xl border transition-all duration-300 cursor-pointer text-left overflow-hidden ${
                    isSelected
                      ? "bg-white dark:bg-zinc-900 border-pink-400 shadow-lg shadow-pink-100/30 dark:shadow-none scale-102"
                      : "bg-white/60 dark:bg-zinc-950/60 border-pink-100/60 dark:border-zinc-900/40 hover:border-pink-200 dark:hover:border-purple-900 hover:shadow-md hover:-translate-y-0.5"
                  }`}
                >
                  {/* Subtle Background Accent */}
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${skill.color} opacity-5 rounded-full blur-xl pointer-events-none`}></div>

                  {/* Icon & Label */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-tr ${skill.color} text-white flex items-center justify-center`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-xs font-bold text-zinc-400 uppercase tracking-widest mr-2">Level</span>
                      <span className="font-display font-black text-sm text-pink-600 dark:text-pink-300">{skill.percent}%</span>
                    </div>
                  </div>

                  <h3 className="font-display font-semibold text-lg text-zinc-800 dark:text-zinc-100 mb-2 flex items-center gap-1.5">
                    {skill.name}
                    <Info className="w-3.5 h-3.5 opacity-40 hover:opacity-100 transition-opacity" />
                  </h3>

                  <p className="font-sans text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                    {t(skill.descKey)}
                  </p>

                  {/* Progress bar container */}
                  <div className="relative w-full h-2 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.1 }}
                      className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                    ></motion.div>
                  </div>

                  {/* Expanded block illustration */}
                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-4 pt-4 border-t border-pink-50 dark:border-zinc-800 text-xs text-zinc-500 dark:text-zinc-400 space-y-2"
                      >
                        <div className="flex items-center gap-2 text-pink-600 dark:text-pink-300 font-semibold uppercase tracking-wider text-10px">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Expertise Core Verified</span>
                        </div>
                        <p>
                          Demonstrated mastery in professional pipelines. Cyifuzo possesses deep, practical familiarity with the theoretical foundations, implementation constraints, and security best practices for {skill.name}.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty response helper */}
        {filteredSkills.length === 0 && (
          <div className="p-12 text-center rounded-2xl bg-white/40 dark:bg-zinc-950/40 border border-zinc-100 dark:border-zinc-800 border-dashed">
            <HelpCircle className="w-8 h-8 text-pink-400 mx-auto mb-3" />
            <span className="font-sans text-sm text-zinc-500 dark:text-zinc-500">
              No matching skills found. Try typing another search term.
            </span>
          </div>
        )}
      </div>
    </section>
  );
};
