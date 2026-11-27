"use client"

import Link from "next/link"
import { LanguageSwitcher, useLanguage } from "@/components/language"
import { ROUTES } from "@/lib/site"

export function Nav({ home = false }: { home?: boolean }) {
  const { language } = useLanguage()
  return (
    <nav className="fixed top-0 inset-x-0 z-40 bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-16 flex items-center gap-5">
        {!home && (
          <Link href={ROUTES.home} className="text-sm font-semibold hover:link-underline">
            ← {language === "ru" ? "К выбору резюме" : "Choose a résumé"}
          </Link>
        )}
        <div className="ml-auto"><LanguageSwitcher /></div>
      </div>
    </nav>
  )
}
