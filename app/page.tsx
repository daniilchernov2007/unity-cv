"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Hero } from "@/components/hero"
import { Nav } from "@/components/nav"
import { useLanguage, usePageMeta } from "@/components/language"
import { ROUTES } from "@/lib/site"

const copy = {
  ru: {
    title: "Даниил Чернов | C# & AI разработчик",
    description: "Больше 4 лет коммерческой разработки на C#: игры на Unity, внутренние .NET-инструменты, AI-сервисы и свои fullstack-проекты в продакшене.",
    choose: "Выберите резюме",
    games: "Игры для ПК, мобильных устройств и WebGL",
    backend: "Сервисы, API и инструменты на .NET",
    ai: "AI-сервисы, LLM, агенты и автоматизация",
  },
  en: {
    title: "Daniil Chernov | C# & AI Developer",
    description: "4+ years of commercial C# development: Unity games, internal .NET tools, AI services and my own fullstack products in production.",
    choose: "Choose a résumé",
    games: "PC, mobile and WebGL games",
    backend: ".NET services, APIs and tools",
    ai: "AI services, LLMs, agents and automation",
  },
}

export default function HomePage() {
  const { language } = useLanguage()
  const t = copy[language === "ru" ? "ru" : "en"]
  usePageMeta(copy)
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Nav home />
      <Hero title="C# & AI Developer" about={t.description} stack={["C# / .NET", "AI / LLM", "Unity", "PostgreSQL", "Docker"]}
        actions={
          <section className="w-full max-w-[48rem]">
            <h2 className="font-script text-3xl mb-3">{t.choose}</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                [ROUTES.ai, "AI / LLM", t.ai],
                [ROUTES.dotnet, "Backend", t.backend],
                [ROUTES.unity, "Unity", t.games],
              ].map(([href, label, summary]) => (
                <Link key={href} href={href} className="group paper rounded-md border border-foreground/25 p-4 hover:border-foreground">
                  <span className="flex items-center justify-between gap-3 font-bold text-xl">{label}<ArrowUpRight className="w-4 h-4" /></span>
                  <span className="block text-xs text-muted-foreground mt-2">{summary}</span>
                </Link>
              ))}
            </div>
          </section>
        }
      />
    </main>
  )
}
