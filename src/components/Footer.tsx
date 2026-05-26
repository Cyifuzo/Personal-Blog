import React from "react";
import { useApp } from "../context/AppContext";
import { ArrowUp, Github, Linkedin, Twitter, MessageSquare, Heart } from "lucide-react";
import { motion } from "motion/react";

export const Footer: React.FC = () => {
  const { t } = useApp();
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { icon: Github, href: "https://github.com/cyifuzoanabelle", label: "GitHub" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: MessageSquare, href: "mailto:cyifuzoana@gmail.com", label: "Email" }
  ];

  return (
    <footer className="py-12 border-t border-pink-100/60 bg-pink-50/10 dark:border-zinc-900 dark:bg-zinc-950/20 text-zinc-600 dark:text-zinc-400">
      <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-8 relative">
        
        {/* Scroll Back To Top Floating Action */}
        <button
          onClick={handleScrollToTop}
          className="p-3 rounded-full bg-white dark:bg-zinc-900 border border-pink-100 hover:border-pink-300 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all text-pink-500 cursor-pointer pointer-events-auto flex items-center justify-center"
          title="Scroll to Top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>

        {/* Branding & Social links row */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
          <div className="text-left md:text-left">
            <h4 className="font-display font-bold text-lg text-zinc-900 dark:text-zinc-50">
              Cyifuzo Anabelle
            </h4>
            <p className="font-sans text-xs text-zinc-400 mt-1">
              {t("heroSubtitle")}
            </p>
          </div>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer referrer"
                className="p-2 rounded-full border border-pink-100/40 hover:border-pink-300 dark:border-zinc-800 hover:text-pink-500 transition-colors pointer-events-auto cursor-pointer"
                title={label}
              >
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        <div className="w-full h-px bg-pink-100/40 dark:bg-zinc-900/60"></div>

        {/* Copyright notice */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full text-xs font-sans text-zinc-400 gap-4">
          <div>
            &copy; {currentYear} Cyifuzo Anabelle. {t("footerRights")}
          </div>

          <div className="flex items-center gap-1.5 justify-center">
            <span>{t("footerDesignText")}</span>
            <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-300 animate-pulse" />
          </div>
        </div>

      </div>
    </footer>
  );
};
