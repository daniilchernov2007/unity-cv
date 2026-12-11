"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import siteText from "@/data/site.json"
import dotnetData from "@/data/dotnet.json"
import translations from "@/data/translations.json"
import { RESUME_DOTNET } from "@/lib/site"
import { experienceDuration, withCrmExperience } from "@/lib/experience"
import type { DotnetProject } from "@/lib/types"
import { useLanguage, usePageMeta } from "@/components/language"
import { Nav } from "@/components/nav"
import { Chip, SectionTitle } from "@/components/primitives"
import { ContactActions, Hero, PillLink, TextLink } from "@/components/hero"
import { ContactsSection } from "@/components/contacts"
import { ExperienceList } from "@/components/experience"
import { CardArrow, CardChips, WorkCard } from "@/components/work-card"
import { PROJECT_CARD_CLASS, ProjectModal, ProjectsCarousel } from "@/components/projects-section"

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
  const [selectedProject, setSelectedProject] = useState<DotnetProject | null>(null)
  const { language } = useLanguage()
  const t = siteText[language as keyof typeof siteText]
  const dotnet = dotnetData[language as keyof typeof dotnetData]
  const experience = withCrmExperience(dotnet.experience, language)
  const profile = translations[language as keyof typeof translations]

  usePageMeta(PAGE_META)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />

      <Hero compact
        title={t.dotnet.title}
        about={t.dotnet.about}
        stack={t.dotnet.stack}
        stats={[
          { value: experienceDuration(language), label: t.dotnet.statYears },
          { value: t.dotnet.statScope, label: t.dotnet.statScopeLabel, small: true },
          { value: t.dotnet.statFormat, label: t.dotnet.statFormatLabel, small: true },
        ]}
        actions={
          <ContactActions links={<TextLink href="#projects">{t.viewProjects} ↓</TextLink>}>
            <PillLink href={RESUME_DOTNET} download outline>
              <Download className="h-4 w-4" />
              {t.downloadResume}
            </PillLink>
          </ContactActions>
        }
      />

      <ProjectsCarousel title={t.dotnet.projects} note={t.dotnet.projectsNote}>
        {dotnet.projects.map((project, i) => (
          <WorkCard
            key={project.id}
            className={PROJECT_CARD_CLASS}
            onClick={() => setSelectedProject(project)}
            image={project.image}
            tag={project.status}
            tagDark={Boolean(project.featured)}
            title={project.title}
            index={i + 1}
            meta={project.role}
            description={project.description}
            footer={
              <>
                <CardChips items={project.technologies.slice(0, 2)} />
                <CardArrow />
              </>
            }
          />
        ))}
      </ProjectsCarousel>

      <section id="experience" className="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-12">
        <SectionTitle title={t.dotnet.experience} note={t.dotnet.experienceNote} />
        <ExperienceList items={experience} />
        <p className="text-sm text-muted-foreground mt-6">{profile.eduLine}</p>
      </section>

      <section id="skills" className="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-12">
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

      {selectedProject && (
        <ProjectModal
          project={{
            title: selectedProject.title,
            description: selectedProject.description,
            role: selectedProject.role,
            image: selectedProject.image,
            imageCaption: selectedProject.imageCaption,
            responsibilities: selectedProject.responsibilities,
            features: selectedProject.features,
            technologies: selectedProject.technologies,
            github: selectedProject.github,
            website: selectedProject.website,
            websiteLabel: selectedProject.websiteLabel ?? t.dotnet.visitWebsite,
            details: [
              { label: profile.status, value: selectedProject.status },
              { label: profile.role, value: selectedProject.role },
            ],
          }}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}
