"use client"

import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { Hero } from "@/components/hero"
import { Nav } from "@/components/nav"
import { useLanguage, usePageMeta } from "@/components/language"
import { ROUTES } from "@/lib/site"

const copy = {
  ru: {
    title: "Даниил Чернов — C# разработчик",
    description: "С 2023 года разрабатываю игры на Unity в коммерческих командах. Делаю игры для ПК, пишу внутренние .NET-инструменты и развиваю Stackum — CRM с онлайн-записью.",
    choose: "Выберите резюме", games: "Игры для ПК, мобильных устройств и WebGL", backend: "Сервисы, API и инструменты на .NET",
  },
  en: {
    title: "Daniil Chernov — C# Developer",
    description: "I’ve worked on games in commercial Unity teams since 2023. I also develop PC games, write internal .NET tools and build Stackum, a CRM with online booking.",
    choose: "Choose a résumé", games: "PC, mobile and WebGL games", backend: ".NET services, APIs and tools",
  },
}

export default function HomePage() {
  const { language } = useLanguage()
  const t = copy[language === "ru" ? "ru" : "en"]
  usePageMeta(copy)
  return (
    <main className="min-h-screen overflow-x-hidden">
      <Nav home />
      <Hero title="C# Developer" about={t.description} stack={["Unity", "C#", "ASP.NET Core", "PostgreSQL"]}
        actions={
          <section className="w-full max-w-[38rem]">
            <h2 className="font-script text-3xl mb-3">{t.choose}</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {[[ROUTES.unity, "Unity", t.games], [ROUTES.dotnet, "Backend", t.backend]].map(([href, label, summary]) => (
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
