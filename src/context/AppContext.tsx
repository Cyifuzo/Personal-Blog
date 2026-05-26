import React, { createContext, useContext, useState, useEffect } from "react";
import { translations, LanguageCode } from "../data/translations";

interface AppContextType {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  isDark: boolean;
  toggleDark: () => void;
  t: (key: string) => string;
  tProject: (id: string) => { title: string; desc: string };
  tBlog: (id: string) => { title: string; excerpt: string; content: string; readTime: string; category: string };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangInternal] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem("cyifuzo_lang");
    return (saved as LanguageCode) || "en";
  });

  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem("cyifuzo_dark");
    if (saved) return saved === "true";
    return false; // Default comfortable soft light mode
  });

  const setLang = (newLang: LanguageCode) => {
    setLangInternal(newLang);
    localStorage.setItem("cyifuzo_lang", newLang);
  };

  const toggleDark = () => {
    setIsDark(prev => {
      const next = !prev;
      localStorage.setItem("cyifuzo_dark", String(next));
      return next;
    });
  };

  // Sync theme class to html element
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [isDark]);

  // Translation helper function
  const t = (key: string): string => {
    const dict = translations[lang] as Record<string, any>;
    return dict[key] || key;
  };

  const tProject = (id: string) => {
    const p = translations[lang].projects[id];
    return p || { title: id, desc: "" };
  };

  const tBlog = (id: string) => {
    const b = translations[lang].blog[id];
    return b || { title: id, excerpt: "", content: "", readTime: "", category: "" };
  };

  return (
    <AppContext.Provider value={{ lang, setLang, isDark, toggleDark, t, tProject, tBlog }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
};
