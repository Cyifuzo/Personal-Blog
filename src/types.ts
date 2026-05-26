export interface LanguageTranslations {
  navHome: string;
  navAbout: string;
  navSkills: string;
  navProjects: string;
  navBlog: string;
  navContact: string;
  heroGreeting: string;
  heroSubtitle: string;
  heroIntro: string;
  heroBtnWork: string;
  heroBtnContact: string;
  aboutTitle: string;
  aboutSubtitle: string;
  aboutParagraph1: string;
  aboutParagraph2: string;
  aboutPassiveQuote: string;
  skillsTitle: string;
  skillsSubtitle: string;
  skillsDesc_JS: string;
  skillsDesc_React: string;
  skillsDesc_UIUX: string;
  skillsDesc_Blockchain: string;
  skillsDesc_ML: string;
  skillsDesc_Networking: string;
  skillsDesc_Databases: string;
  skillsDesc_DataStructures: string;
  skillsDesc_WebDev: string;
  projectsTitle: string;
  projectsSubtitle: string;
  projectsLivePreview: string;
  projectsViewCode: string;
  blogTitle: string;
  blogSubtitle: string;
  blogReadMore: string;
  blogClose: string;
  contactTitle: string;
  contactSubtitle: string;
  contactFormName: string;
  contactFormEmail: string;
  contactFormMessage: string;
  contactFormSubmit: string;
  contactFormSending: string;
  contactFormSuccess: string;
  contactPhone: string;
  contactEmail: string;
  contactLocationText: string;
  footerRights: string;
  footerDesignText: string;
}

export interface Project {
  id: string;
  titleKey: string; // Key to translate or hardcode
  descKey: string;
  tags: string[];
  link: string;
  github: string;
  colorClass: string;
}

export interface BlogPost {
  id: string;
  titleKey: string;
  excerptKey: string;
  contentKey: string;
  date: string;
  readTimeKey: string;
  categoryKey: string;
  colorClass: string;
}
