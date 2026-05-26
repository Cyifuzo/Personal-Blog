import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { projectsList } from "../data/portfolio";
import { Project } from "../types";
import { FolderGit2, ExternalLink, Github, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Projects: React.FC = () => {
  const { t, tProject } = useApp();
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Collect all unique tags for filtering
  const allTags = Array.from(new Set(projectsList.flatMap(p => p.tags)));

  const filteredProjects = selectedTag
    ? projectsList.filter(p => p.tags.includes(selectedTag))
    : projectsList;

  return (
    <section
      id="projects"
      className="py-24 relative overflow-hidden bg-white dark:bg-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section title */}
        <div className="flex flex-col items-center text-center mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-pink-100 text-pink-700 dark:bg-purple-950/60 dark:text-purple-300 mb-3"
          >
            {t("navProjects")}
          </motion.div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t("projectsTitle")}
          </h2>
          <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-lg">
            {t("projectsSubtitle")}
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mt-4"></div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap justify-center items-center gap-2 mb-12 max-w-3xl mx-auto">
          <button
            onClick={() => setSelectedTag(null)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
              selectedTag === null
                ? "bg-pink-500 text-white shadow-sm"
                : "bg-pink-50 text-pink-700 hover:bg-pink-100 dark:bg-purple-950/20 dark:text-purple-300 dark:hover:bg-purple-950/40"
            }`}
          >
            All Projects
          </button>
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                selectedTag === tag
                  ? "bg-pink-500 text-white shadow-sm"
                  : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-800"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              const { title, desc } = tProject(project.id);

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`rounded-3xl border p-6 flex flex-col justify-between text-left transition-all duration-300 hover:shadow-xl hover:-translate-y-1 relative group overflow-hidden ${project.colorClass}`}
                >
                  {/* Glassmorphic sheen overlay */}
                  <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

                  <div>
                    {/* Upper Row */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="p-3 bg-white dark:bg-zinc-900 shadow-sm rounded-2xl flex items-center justify-center text-pink-500 dark:text-pink-300">
                        <FolderGit2 className="w-5 h-5" />
                      </div>

                      {/* Sparkles on hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-pink-400">
                        <Sparkles className="w-4 h-4 animate-spin-slow" />
                      </div>
                    </div>

                    {/* Title */}
                    <h3 className="font-display font-bold text-xl text-zinc-800 dark:text-zinc-100 mb-3 group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">
                      {title}
                    </h3>

                    {/* Description */}
                    <p className="font-sans text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                      {desc}
                    </p>
                  </div>

                  <div>
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-lg text-9px font-bold uppercase tracking-wider bg-white/50 dark:bg-zinc-900/40 text-zinc-600 dark:text-zinc-300 border border-zinc-100 dark:border-zinc-800"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="h-px bg-zinc-200/50 dark:bg-zinc-800/60 mb-4"></div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-4">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-pink-600 hover:text-pink-700 dark:text-pink-300 dark:hover:text-pink-200 pointer-events-auto cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>{t("projectsLivePreview")}</span>
                      </a>

                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer referrer"
                        className="flex items-center gap-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 pointer-events-auto cursor-pointer"
                      >
                        <Github className="w-4 h-4" />
                        <span>{t("projectsViewCode")}</span>
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
