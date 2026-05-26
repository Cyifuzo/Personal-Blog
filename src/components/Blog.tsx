import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { blogPostsList } from "../data/portfolio";
import { BlogPost } from "../types";
import { BookOpen, Calendar, Clock, X, Bookmark, Share2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export const Blog: React.FC = () => {
  const { t, tBlog } = useApp();
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [bookmarkedList, setBookmarkedList] = useState<string[]>([]);

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarkedList(prev =>
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="blog"
      className="py-24 relative overflow-hidden bg-rose-50/20 via-transparent to-pink-50/10 dark:from-zinc-950 dark:to-zinc-950"
    >
      <div className="max-w-7xl mx-auto px-6 relative">
        {/* Section title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest bg-pink-100 text-pink-700 dark:bg-purple-950/60 dark:text-purple-300 mb-3"
          >
            {t("navBlog")}
          </motion.div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t("blogTitle")}
          </h2>
          <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-lg">
            {t("blogSubtitle")}
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mt-4"></div>
        </div>

        {/* Blog Post List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPostsList.map((post, index) => {
            const { title, excerpt, readTime, category } = tBlog(post.id);
            const isBookmarked = bookmarkedList.includes(post.id);

            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                onClick={() => setActivePost(post)}
                className={`rounded-2xl border bg-white dark:bg-zinc-900 shadow-sm p-6 flex flex-col justify-between text-left cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 relative group ${post.colorClass}`}
              >
                <div>
                  {/* Category & Bookmark Row */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-2.5 py-1 rounded-full text-9px font-bold uppercase tracking-wider bg-pink-100/50 dark:bg-purple-950/40 text-pink-700 dark:text-purple-300">
                      {category}
                    </span>
                    <button
                      onClick={(e) => toggleBookmark(post.id, e)}
                      className="p-1 rounded-full text-zinc-400 hover:text-pink-500 dark:text-zinc-500 dark:hover:text-pink-300 cursor-pointer pointer-events-auto transition-colors"
                      title="Bookmark post"
                    >
                      <Bookmark className={`w-4 justify-center h-4 ${isBookmarked ? "fill-pink-500 text-pink-500" : ""}`} />
                    </button>
                  </div>

                  {/* Title */}
                  <h3 className="font-display font-medium text-lg text-zinc-950 dark:text-zinc-50 group-hover:text-pink-500 dark:group-hover:text-pink-300 transition-colors mb-3 line-clamp-2">
                    {title}
                  </h3>

                  {/* Excerpt */}
                  <p className="font-sans text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed mb-6 line-clamp-3">
                    {excerpt}
                  </p>
                </div>

                {/* Footer Meta Row */}
                <div>
                  <div className="h-px bg-zinc-100 dark:bg-zinc-800 mb-4"></div>
                  <div className="flex items-center justify-between text-10px font-semibold text-zinc-400 dark:text-zinc-500">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{readTime}</span>
                    </div>
                  </div>

                  {/* Call-to-read Link */}
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-pink-600 dark:text-pink-300 group-hover:underline mt-4">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{t("blogReadMore")}</span>
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Modal Story Reader */}
        <AnimatePresence>
          {activePost && (() => {
            const { title, content, readTime, category } = tBlog(activePost.id);

            return (
              <>
                {/* Backdrop overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setActivePost(null)}
                  className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
                >
                  {/* Modal container card */}
                  <motion.div
                    initial={{ scale: 0.95, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    exit={{ scale: 0.95, y: 20, opacity: 0 }}
                    transition={{ type: "spring", damping: 25, stiffness: 350 }}
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl border border-pink-100/50 dark:border-zinc-800 shadow-2xl overflow-hidden text-left flex flex-col max-h-[90vh]"
                  >
                    {/* Upper decorative row */}
                    <div className="p-6 border-b border-pink-50 dark:border-zinc-800 flex items-center justify-between bg-gradient-to-r from-pink-50/25 to-purple-50/25 dark:from-purple-950/20 dark:to-transparent">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-1 rounded-full text-9px font-bold uppercase tracking-wider bg-pink-100 text-pink-700 dark:bg-purple-950/60 dark:text-purple-300">
                          {category}
                        </span>
                        <span className="text-zinc-300 dark:text-zinc-700">|</span>
                        <div className="flex items-center gap-1 text-10px text-zinc-400">
                          <Clock className="w-3 h-3" />
                          <span>{readTime}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Action buttons */}
                        <button
                          onClick={() => {
                            if (navigator.share) {
                              navigator.share({ title, text: content, url: window.location.href });
                            } else {
                              navigator.clipboard.writeText(window.location.href);
                              alert("URL copied beautifully!");
                            }
                          }}
                          className="p-1 rounded-full text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer pointer-events-auto"
                          title="Share"
                        >
                          <Share2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setActivePost(null)}
                          className="p-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-pink-100 hover:text-pink-600 dark:hover:bg-purple-950 dark:hover:text-purple-300 transition-colors cursor-pointer pointer-events-auto"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Content area */}
                    <div className="p-8 overflow-y-auto space-y-6 flex-1">
                      <div className="space-y-3">
                        <div className="flex items-center gap-1.5 text-xs text-pink-500 font-semibold tracking-wider uppercase">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>Aesthetic Tech Insights</span>
                        </div>
                        <h2 className="font-display font-medium text-2xl md:text-3xl text-zinc-900 dark:text-white leading-tight">
                          {title}
                        </h2>
                        <div className="font-sans text-xs text-zinc-400 flex items-center gap-2 pt-1">
                          <span>By Cyifuzo Anabelle</span>
                          <span>•</span>
                          <span>Published {activePost.date}</span>
                        </div>
                      </div>

                      <div className="h-px bg-pink-50 dark:bg-zinc-800/80"></div>

                      <p className="font-sans text-sm md:text-base text-zinc-700 dark:text-zinc-300 leading-relaxed whitespace-pre-wrap">
                        {content}
                      </p>
                    </div>

                    {/* Footer Row */}
                    <div className="p-6 border-t border-pink-50 dark:border-zinc-800 flex justify-end">
                      <button
                        onClick={() => setActivePost(null)}
                        className="px-5 py-2.5 rounded-full font-semibold text-xs border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-pink-300 hover:bg-pink-50/10 transition-colors cursor-pointer pointer-events-auto"
                      >
                        {t("blogClose")}
                      </button>
                    </div>
                  </motion.div>
                </motion.div>
              </>
            );
          })()}
        </AnimatePresence>
      </div>
    </section>
  );
};
