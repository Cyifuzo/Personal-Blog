import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Phone, Mail, MapPin, Send, CheckCircle, Heart, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export const Contact: React.FC = () => {
  const { t } = useApp();
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [isSending, setIsSending] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert("Please fill in all input fields.");
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch("https://formsubmit.co/ajax/cyifuzoana@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `New Contact Form Submission from ${formData.name}`
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", message: "" });
        
        // Auto clear success notice
        setTimeout(() => setIsSuccess(false), 6000);
      } else {
        const errData = await response.json();
        alert(errData.message || "Something went wrong. Please try again.");
      }
    } catch (error) {
      console.error("Form submit error", error);
      alert("Failed to submit form. Please check your connection and try again.");
    } finally {
      setIsSending(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <section
      id="contact"
      className="py-24 relative overflow-hidden bg-white dark:bg-zinc-950"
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
            {t("navContact")}
          </motion.div>
          <h2 className="font-display font-bold text-3xl md:text-4xl text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t("contactTitle")}
          </h2>
          <p className="font-sans text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-lg">
            {t("contactSubtitle")}
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mt-4"></div>
        </div>

        {/* Contact layout grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
          {/* Card columns with personal info (5 Cols) */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col gap-6 text-left justify-center">
            
            {/* Ambient greeting box */}
            <div className="p-8 rounded-3xl bg-gradient-to-tr from-pink-500/5 via-indigo-500/5 to-transparent border border-pink-100/50 dark:border-purple-950/40 relative">
              <h3 className="font-display font-semibold text-lg text-zinc-800 dark:text-zinc-100 mb-3 flex items-center gap-1.5">
                <Sparkles className="w-5 h-5 text-pink-400" />
                Cyifuzo Anabelle
              </h3>
              <p className="font-sans text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                Based in Kigali, Rwanda, I work globally with modern companies. Connecting pristine visuals with performance engineering is my absolute focus. Let's start an inquiry!
              </p>

              {/* Quick Info Grid */}
              <div className="space-y-4 font-sans text-sm">
                
                {/* Phone */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-pink-50 dark:bg-zinc-900 rounded-2xl text-pink-500 group-hover:bg-pink-100 group-hover:scale-110 transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-11px font-bold text-zinc-400 uppercase tracking-widest block">{t("contactPhone")}</span>
                    <a href="tel:0790851234" className="font-semibold text-zinc-700 dark:text-zinc-200 hover:text-pink-500 transition-colors pointer-events-auto cursor-pointer">
                      0790851234
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-purple-50 dark:bg-zinc-900 rounded-2xl text-purple-500 group-hover:bg-purple-100 group-hover:scale-110 transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-11px font-bold text-zinc-400 uppercase tracking-widest block">{t("contactEmail")}</span>
                    <a href="mailto:cyifuzoana@gmail.com" className="font-semibold text-zinc-700 dark:text-zinc-200 hover:text-pink-500 transition-colors pointer-events-auto cursor-pointer">
                      cyifuzoana@gmail.com
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-center gap-4 group">
                  <div className="p-3 bg-indigo-50 dark:bg-zinc-900 rounded-2xl text-indigo-500 group-hover:bg-indigo-100 group-hover:scale-110 transition-all">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-11px font-bold text-zinc-400 uppercase tracking-widest block">Core Location</span>
                    <span className="font-semibold text-zinc-700 dark:text-zinc-200">
                      {t("contactLocationText")}
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Form cards columns (7 Cols) */}
          <div className="lg:col-span-12 xl:col-span-7">
            <div className="p-8 rounded-3xl bg-white border border-pink-100 dark:border-zinc-800 dark:bg-zinc-900 shadow-xl relative overflow-hidden">
              
              {/* Success Banner */}
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 text-sm font-semibold flex items-center gap-2 mb-6 border border-emerald-100 dark:border-emerald-900/40"
                >
                  <CheckCircle className="w-5 h-5" />
                  <span>{t("contactFormSuccess")}</span>
                </motion.div>
              )}

              {/* Form Element */}
              <form onSubmit={handleSubmit} className="space-y-5 text-left">
                {/* Grid row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest block">
                      {t("contactFormName")}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Anabelle"
                      disabled={isSending}
                      className="w-full px-4 py-3 rounded-xl border border-pink-100 dark:border-zinc-800 dark:bg-zinc-950/60 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none focus:border-pink-300 dark:focus:border-purple-800 transition-all"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest block">
                      {t("contactFormEmail")}
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@domain.com"
                      disabled={isSending}
                      className="w-full px-4 py-3 rounded-xl border border-pink-100 dark:border-zinc-800 dark:bg-zinc-950/60 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none focus:border-pink-300 dark:focus:border-purple-800 transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest block">
                    {t("contactFormMessage")}
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Describe your goals in detail..."
                    disabled={isSending}
                    className="w-full px-4 py-3 rounded-xl border border-pink-100 dark:border-zinc-800 dark:bg-zinc-950/60 text-zinc-800 dark:text-zinc-200 text-sm focus:outline-none focus:border-pink-300 dark:focus:border-purple-800 transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSending}
                  className="w-full py-4 px-6 rounded-2xl font-bold text-sm text-white bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 active:scale-98 transition-all flex items-center justify-center gap-2 mt-2 cursor-pointer disabled:opacity-50 pointer-events-auto"
                >
                  <Send className={`w-4 h-4 ${isSending ? "animate-ping" : ""}`} />
                  <span>{isSending ? t("contactFormSending") : t("contactFormSubmit")}</span>
                </button>
              </form>

              {/* Aesthetic footnote */}
              <div className="flex items-center justify-center gap-1.5 text-zinc-300/80 dark:text-zinc-700/80 mt-6 text-11px">
                <Heart className="w-3.5 h-3.5 text-pink-300" />
                <span>We strictly respect encrypted protocols & private inquiry standard</span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
