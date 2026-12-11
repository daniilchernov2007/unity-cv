"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import translations from "@/data/translations.json"
import siteText from "@/data/site.json"
import projectsData from "@/data/projects.json"
import experienceData from "@/data/experience.json"
import { RESUME_UNITY } from "@/lib/site"
import { experienceDuration, withCrmExperience } from "@/lib/experience"
import type { Project, ProjectCollection } from "@/lib/types"
import { useLanguage, usePageMeta } from "@/components/language"
import { Nav } from "@/components/nav"
import { SectionTitle } from "@/components/primitives"
import { ContactActions, Hero, PillLink } from "@/components/hero"
import { ContactsSection } from "@/components/contacts"
import { ExperienceList } from "@/components/experience"
import { StoreLinks } from "@/components/store-links"
import { WorkCard } from "@/components/work-card"
import { PROJECT_CARD_CLASS, ProjectModal, ProjectsCarousel } from "@/components/projects-section"

const keyStack = ["Unity", "C#", "Zenject", "UniTask", "Addressables", "DOTween", "ECS / FSM / BT", "Photon Fusion", "AppLovin MAX", "Firebase", "CI/CD"]

const PAGE_META = {
  en: { title: "Daniil Chernov — Unity Developer", description: translations.en.about },
  ru: { title: "Даниил Чернов — Unity-разработчик", description: translations.ru.about },
}

type ProjectFilter = "all" | "studio" | "personal"

const companyOrder = ["PatternMasters", "CarrotHood"]

function projectRank(project: Project) {
  const index = project.company ? companyOrder.indexOf(project.company) : -1
  return index === -1 ? companyOrder.length : index
}

export default function UnityPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [filter, setFilter] = useState<ProjectFilter>("all")
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]
  const s = siteText[language as keyof typeof siteText]
  const projects: ProjectCollection = projectsData[language as keyof typeof projectsData]
  const experience = withCrmExperience(experienceData[language as keyof typeof experienceData], language)
  const unityDuration = experienceDuration(language, true)

  usePageMeta(PAGE_META)

  const inDevTitles = new Set(projects.inDevelopment.map((p) => p.title))
  const allProjects = [...[...projects.published].reverse(), ...projects.inDevelopment].sort(
    (a, b) => projectRank(a) - projectRank(b)
  )
  const studioProjects = allProjects.filter((p) => p.company)
  const personalProjects = allProjects.filter((p) => !p.company)
  const list = filter === "studio" ? studioProjects : filter === "personal" ? personalProjects : allProjects

  const filters: { key: ProjectFilter; label: string; count: number }[] = [
    { key: "all", label: t.filterAll, count: allProjects.length },
    { key: "studio", label: t.filterStudio, count: studioProjects.length },
    { key: "personal", label: t.filterPersonal, count: personalProjects.length },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />

      <Hero compact
        title={t.title}
        about={t.about}
        stack={keyStack}
        stats={[
          { value: String(projects.published.length), label: t.statGames },
          { value: unityDuration, label: t.statYears },
          { value: "Mobile · WebGL · PC", label: t.statPlatforms, small: true },
        ]}
        actions={
          <ContactActions>
            <PillLink href={RESUME_UNITY} download outline>
              <Download className="h-4 w-4" />
              {s.downloadResume}
            </PillLink>
          </ContactActions>
        }
      />

      <ProjectsCarousel
        title={t.navProjects}
        note={`${t.swipe} →`}
        filters={filters}
        activeFilter={filter}
        onFilterChange={setFilter}
        resetKey={filter}
      >
        {list.map((project, i) => {
          const inDevelopment = inDevTitles.has(project.title)
          return (
            <WorkCard
              key={project.title}
              className={PROJECT_CARD_CLASS}
              onClick={() => setSelectedProject(project)}
              image={project.image}
              status={inDevelopment || project.status ? project.status ?? t.inProgress : undefined}
              tag={project.company ?? t.personalProject}
              tagDark={Boolean(project.company)}
              title={project.title}
              index={i + 1}
              meta={`${project.role} · ${project.date}`}
              description={project.description}
              footer={
                <>
                  <StoreLinks links={project.storeLinks} />
                  <span className="text-[11px] text-muted-foreground truncate">{project.platforms}</span>
                </>
              }
            />
          )
        })}
      </ProjectsCarousel>

      <section id="experience" className="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-12">
        <SectionTitle title={t.experience} note={`${unityDuration} ${language === "ru" ? "в Unity" : "in Unity"}`} />

        <ExperienceList items={experience} />

        <p className="text-sm text-muted-foreground mt-6">{t.eduLine}</p>
      </section>

      <ContactsSection heading={t.letsWork} note={t.writeMe} />

      {selectedProject && (
        <ProjectModal
          project={{
            title: selectedProject.title,
            description: selectedProject.description,
            role: selectedProject.role,
            image: selectedProject.image,
            responsibilities: selectedProject.responsibilities,
            features: selectedProject.features,
            technologies: selectedProject.technologies,
            github: selectedProject.github,
            website: selectedProject.website,
            storeLinks: selectedProject.storeLinks,
            details: [
              { label: t.company, value: selectedProject.company ?? t.personalProject },
              {
                label: t.status,
                value:
                  selectedProject.status ??
                  (inDevTitles.has(selectedProject.title) ? t.inProgress : t.released),
              },
              { label: t.timeline, value: selectedProject.date },
              { label: t.teamSize, value: selectedProject.team },
              { label: t.platforms, value: selectedProject.platforms || "—" },
            ],
          }}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}
