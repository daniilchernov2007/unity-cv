"use client"

import { Download } from "lucide-react"
import siteText from "@/data/site.json"
import dotnetData from "@/data/dotnet.json"
import { RESUME_DOTNET, formatYears, getCareerYears } from "@/lib/site"
import { useLanguage, usePageMeta } from "@/components/language"
import { Nav } from "@/components/nav"
import { Chip, SectionTitle } from "@/components/primitives"
import { ContactActions, Hero, PillLink, TextLink } from "@/components/hero"
import { ContactsSection } from "@/components/contacts"
import { ExperienceList } from "@/components/experience"
import { DotnetCard } from "@/components/dotnet-projects"

const PAGE_META = {
  en: {
    title: "Daniil Chernov — C# / .NET Developer",
    description:
      "C# / .NET developer: ASP.NET Core backends, PostgreSQL and Docker, internal .NET tooling and CI/CD automation. Own products in production.",
  },
  ru: {
    title: "Даниил Чернов — C# / .NET-разработчик",
    description:
      "C# / .NET-разработчик: backend на ASP.NET Core, PostgreSQL и Docker, внутренние .NET-инструменты и автоматизация CI/CD. Свои продукты в продакшене.",
  },
}

export default function DotnetPage() {
  const { language } = useLanguage()
  const t = siteText[language as keyof typeof siteText]
  const dotnet = dotnetData[language as keyof typeof dotnetData]

  usePageMeta(PAGE_META)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />

      <Hero
        title={t.dotnet.title}
        about={t.dotnet.about}
        stack={t.dotnet.stack}
        stats={[
          { value: formatYears(getCareerYears(), language), label: t.dotnet.statYears },
          { value: t.dotnet.statScope, label: t.dotnet.statScopeLabel, small: true },
          { value: t.dotnet.statFormat, label: t.dotnet.statFormatLabel, small: true },
        ]}
        actions={
          <ContactActions stack links={<TextLink href="#projects">{t.viewProjects} ↓</TextLink>}>
            <PillLink href={RESUME_DOTNET} download outline>
              <Download className="h-4 w-4" />
              {t.downloadResume}
            </PillLink>
          </ContactActions>
        }
      />

      <section id="projects" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionTitle title={t.dotnet.projects} note={t.dotnet.projectsNote} />
        <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4">
          {dotnet.projects.map((project, i) => (
            <DotnetCard
              key={project.id}
              project={project}
              index={i + 1}
              visitLabel={t.dotnet.visitWebsite}
            />
          ))}
        </div>
      </section>

      <section id="experience" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionTitle title={t.dotnet.experience} note={t.dotnet.experienceNote} />
        <ExperienceList items={dotnet.experience} />
      </section>

      <section id="skills" className="max-w-7xl mx-auto px-5 md:px-10 py-20 md:py-28">
        <SectionTitle title={t.dotnet.skills} />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 border-t border-foreground/20 pt-10">
          {dotnet.skills.map((group) => (
            <div key={group.title}>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground">{group.title}</h3>
              <div className="flex flex-wrap gap-1.5 mt-4">
                {group.items.map((item) => (
                  <Chip key={item}>{item}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <ContactsSection heading={t.workTogether} note={t.writeMe} />
    </div>
  )
}
