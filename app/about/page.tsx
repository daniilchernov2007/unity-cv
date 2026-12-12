"use client"

import { ArrowUpRight } from "lucide-react"
import translations from "@/data/translations.json"
import siteText from "@/data/site.json"
import projectsData from "@/data/projects.json"
import { experienceDuration, withCrmExperience } from "@/lib/experience"
import { useLanguage, usePageMeta } from "@/components/language"
import { Nav } from "@/components/nav"
import { SectionTitle } from "@/components/primitives"
import { ContactActions, Hero } from "@/components/hero"
import { ContactsSection } from "@/components/contacts"
import { ExperienceList } from "@/components/experience"

const RUSTORE = "https://www.rustore.ru/catalog/app/com.swipe2pass.app"
const PINGRADAR = "https://pingradar.ru/"

const PAGE_META = {
  en: {
    title: "Daniil Chernov — About",
    description:
      "C# developer from Ekaterinburg: .NET tooling, ASP.NET Core backends and Unity games. How I work, facts and experience.",
  },
  ru: {
    title: "Даниил Чернов — Обо мне",
    description:
      "C#-разработчик из Екатеринбурга: .NET-инструменты, backend на ASP.NET Core и игры на Unity. Как я работаю, факты и опыт.",
  },
}

export default function AboutPage() {
  const { language } = useLanguage()
  const t = siteText[language as keyof typeof siteText]
  const tr = translations[language as keyof typeof translations]
  const projects = projectsData[language as keyof typeof projectsData]
  const duration = experienceDuration(language)

  usePageMeta(PAGE_META)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />

      <Hero
        title={t.about.title}
        about={t.about.lead}
        stack={t.about.stack}
        stats={[
          { value: duration, label: t.about.statYears },
          { value: String(projects.published.length), label: tr.statGames },
          { value: t.about.statScope, label: t.about.statScopeLabel, small: true },
        ]}
        actions={<ContactActions />}
      />

      <section id="bio" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionTitle title={t.about.bioTitle} />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-7 space-y-5">
            {t.about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="text-[17px] leading-[1.75]">
                {paragraph}
              </p>
            ))}
          </div>
          <div className="lg:col-span-5">
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{t.about.factsTitle}</h3>
            <dl className="border-t border-foreground/15">
              {t.about.facts.map((fact) => (
                <div key={fact.label} className="py-3 border-b border-foreground/15 text-sm">
                  <dt className="text-muted-foreground">{fact.label}</dt>
                  <dd className="font-semibold mt-1">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="experience" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionTitle title={t.about.experienceTitle} note={duration} />
        <ExperienceList items={withCrmExperience(t.about.experience, language)} />
        <p className="text-sm text-muted-foreground mt-6">{tr.eduLine}</p>
      </section>

      <section id="other" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionTitle title={t.about.otherTitle} />
        <div className="space-y-8 max-w-[48rem]">
          <div>
            <p className="text-[17px] leading-[1.75]">{t.about.pingradarLead}</p>
            <a
              href={PINGRADAR}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-sm font-semibold link-underline hover:opacity-70"
            >
              {t.about.pingradarWebsite}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          <div>
            <p className="text-[17px] leading-[1.75]">{t.about.otherLead}</p>
            <a
              href={RUSTORE}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-3 text-sm font-semibold link-underline hover:opacity-70"
            >
              {t.about.otherWebsite}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <ContactsSection heading={t.workTogether} note={t.writeMe} />
    </div>
  )
}
