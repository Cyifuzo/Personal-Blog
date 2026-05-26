import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { LanguageCode } from "../data/translations";
import { Sun, Moon, Globe, Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const languages: { code: LanguageCode; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "sw", label: "Kiswahili", flag: "🇰🇪" },
  { code: "rw", label: "Kinyarwanda", flag: "🇷🇼" }
];

export const Header: React.FC = () => {
  const { lang, setLang, isDark, toggleDark, t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "home", label: t("navHome") },
    { id: "about", label: t("navAbout") },
    { id: "skills", label: t("navSkills") },
    { id: "projects", label: t("navProjects") },
    { id: "blog", label: t("navBlog") },
    { id: "contact", label: t("navContact") }
  ];

  const currentLangObj = languages.find(l => l.code === lang) || languages[0];

  const handleNavClick = (id: string) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? "py-3 bg-white/70 dark:bg-zinc-950/80 backdrop-blur-md shadow-sm border-b border-pink-100/40 dark:border-zinc-800/40"
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => handleNavClick("home")}
          className="relative group flex items-center gap-2 cursor-pointer"
        >
          <span className="font-display font-medium text-lg md:text-xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 dark:from-pink-400 dark:via-purple-300 dark:to-indigo-300">
            Cyifuzo Anabelle
          </span>
          <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-pink-400 to-purple-400 transition-all group-hover:w-full"></span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navItems.map(item => (
              <li key={item.id}>
                <button
                  onClick={() => handleNavClick(item.id)}
                  className="font-sans text-sm font-medium text-zinc-600 hover:text-pink-500 dark:text-zinc-300 dark:hover:text-pink-300 transition-colors pointer-events-auto cursor-pointer"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="h-4 w-px bg-zinc-200 dark:bg-zinc-800"></div>

          {/* Interactive controls */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border border-pink-100 bg-pink-50/20 dark:border-zinc-800 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 hover:border-pink-300 hover:bg-pink-50/40 dark:hover:border-purple-900 transition-all cursor-pointer"
              >
                <span>{currentLangObj.flag}</span>
                <span>{currentLangObj.label}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-60" />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <>
                    {/* Overlay to close */}
                    <div
                      className="fixed inset-0 z-10"
                      onClick={() => setLangDropdownOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95, y: 10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: 10 }}
                      className="absolute right-0 mt-2 w-44 rounded-2xl bg-white dark:bg-zinc-900 border border-pink-100/60 dark:border-zinc-800/80 p-2 shadow-xl z-20"
                    >
                      {languages.map(item => (
                        <button
                          key={item.code}
                          onClick={() => {
                            setLang(item.code);
                            setLangDropdownOpen(false);
                          }}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-left text-sm font-medium transition-colors cursor-pointer ${
                            lang === item.code
                              ? "bg-pink-100/50 text-pink-700 dark:bg-purple-950/40 dark:text-purple-300"
                              : "text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/60"
                          }`}
                        >
                          <span>{item.flag}</span>
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Light / Dark selector */}
            <button
              onClick={toggleDark}
              className="p-2 rounded-full border border-pink-100 bg-pink-50/20 dark:border-zinc-800 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 hover:text-pink-500 hover:border-pink-300 transition-all cursor-pointer"
              title="Toggle theme"
            >
              {isDark ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu and controls toggle */}
        <div className="flex lg:hidden items-center gap-3">
          {/* Quick Language Cycle */}
          <button
            onClick={() => {
              const currentIdx = languages.findIndex(l => l.code === lang);
              const nextIdx = (currentIdx + 1) % languages.length;
              setLang(languages[nextIdx].code);
            }}
            className="flex items-center justify-center p-2 rounded-full border border-pink-100 bg-pink-50/20 dark:border-zinc-800 dark:bg-zinc-900/40 text-sm cursor-pointer"
            title="Cycle Language"
          >
            <span>{currentLangObj.flag}</span>
          </button>

          {/* Quick theme toggler */}
          <button
            onClick={toggleDark}
            className="p-2 rounded-full border border-pink-100 bg-pink-50/20 dark:border-zinc-800 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 cursor-pointer"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full border border-pink-100 bg-pink-50/20 dark:border-zinc-800 dark:bg-zinc-900/40 text-zinc-700 dark:text-zinc-300 cursor-pointer"
          >
            {isOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile structural menu panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden border-b border-pink-100 dark:border-zinc-800 bg-white dark:bg-zinc-950 backdrop-blur-md overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              <ul className="flex flex-col gap-3">
                {navItems.map(item => (
                  <li key={item.id}>
                    <button
                      onClick={() => handleNavClick(item.id)}
                      className="w-full text-left font-sans text-base font-medium py-1.5 text-zinc-600 hover:text-pink-500 dark:text-zinc-300 dark:hover:text-pink-300 cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="h-px bg-zinc-100 dark:bg-zinc-800"></div>

              {/* Language display inside mobile drawer */}
              <div className="flex flex-wrap gap-2">
                {languages.map(item => (
                  <button
                    key={item.code}
                    onClick={() => {
                      setLang(item.code);
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      lang === item.code
                        ? "border-pink-300 bg-pink-50 text-pink-700 dark:border-purple-800 dark:bg-purple-950/60 dark:text-purple-300"
                        : "border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400"
                    }`}
                  >
                    <span>{item.flag}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
