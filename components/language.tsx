"use client"

import { createContext, useCallback, useContext, useEffect, useState } from "react"

type PageMeta = Record<"en" | "ru", { title: string; description: string }>

const LanguageContext = createContext({
  language: "en",
  setLanguage: (lang: string) => {},
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState("en")

  const setLanguage = useCallback((lang: string) => {
    localStorage.setItem("preferred-language", lang)
    setLanguageState(lang)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem("preferred-language")
    if (saved === "ru" || saved === "en") {
      setLanguageState(saved)
    } else if (navigator.language.toLowerCase().startsWith("ru")) {
      setLanguageState("ru")
    }
  }, [])

  return <LanguageContext.Provider value={{ language, setLanguage }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}

export function usePageMeta(meta: PageMeta) {
  const { language } = useLanguage()

  useEffect(() => {
    const entry = meta[language === "ru" ? "ru" : "en"]
    document.documentElement.lang = language
    document.title = entry.title
    document.querySelector('meta[name="description"]')?.setAttribute("content", entry.description)
  }, [language, meta])
}

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <div className="flex items-center gap-1.5 text-sm">
      {["en", "ru"].map((lang, i) => (
        <span key={lang} className="flex items-center gap-1.5">
          {i > 0 && <span className="text-muted-foreground/50">/</span>}
          <button
            onClick={() => setLanguage(lang)}
            className={`uppercase transition-colors ${
              language === lang ? "font-bold text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {lang}
          </button>
        </span>
      ))}
    </div>
  )
}
