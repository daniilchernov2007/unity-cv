"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import { Download, Github, X, ChevronLeft, ChevronRight } from "lucide-react"
import translations from "@/data/translations.json"
import siteText from "@/data/site.json"
import projectsData from "@/data/projects.json"
import experienceData from "@/data/experience.json"
import { RESUME_UNITY, getCareerYears, withBase } from "@/lib/site"
import type { Project } from "@/lib/types"
import { useLanguage, usePageMeta } from "@/components/language"
import { Nav } from "@/components/nav"
import { Chip, SectionTitle } from "@/components/primitives"
import { ContactActions, Hero, PillLink } from "@/components/hero"
import { ContactsSection } from "@/components/contacts"
import { ExperienceList } from "@/components/experience"
import { StoreLinks } from "@/components/store-links"
import { WorkCard } from "@/components/work-card"

type Translation = (typeof translations)["en"]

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
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]
  const s = siteText[language as keyof typeof siteText]
  const projects = projectsData[language as keyof typeof projectsData]
  const experience = experienceData[language as keyof typeof experienceData]

  usePageMeta(PAGE_META)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />

      <Hero compact
        title={t.title}
        about={t.about}
        stack={keyStack}
        stats={[
          { value: String(projects.published.length), label: t.statGames },
          { value: String(getCareerYears()), label: t.statYears },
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

      <ProjectsSection projects={projects} t={t} onSelect={setSelectedProject} />

      <section id="experience" className="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-12">
        <SectionTitle title={t.experience} note={`${getCareerYears()}+ ${t.statYears}`} />

        <ExperienceList items={experience} />

        <p className="text-sm text-muted-foreground mt-6">{t.eduLine}</p>
      </section>

      <ContactsSection heading={t.letsWork} note={t.writeMe} />

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          inDevelopment={projects.inDevelopment.some((p) => p.title === selectedProject.title)}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </div>
  )
}

function ProjectsSection({
  projects,
  t,
  onSelect,
}: {
  projects: { published: Project[]; inDevelopment: Project[] }
  t: Translation
  onSelect: (p: Project) => void
}) {
  const [filter, setFilter] = useState<ProjectFilter>("all")
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)
  const sliderRef = useRef<HTMLDivElement>(null)

  const inDevTitles = new Set(projects.inDevelopment.map((p) => p.title))
  const allProjects = [...[...projects.published].reverse(), ...projects.inDevelopment].sort(
    (a, b) => projectRank(a) - projectRank(b)
  )
  const studioProjects = allProjects.filter((p) => p.company)
  const personalProjects = allProjects.filter((p) => !p.company)
  const list = filter === "studio" ? studioProjects : filter === "personal" ? personalProjects : allProjects

  const updateArrows = useCallback(() => {
    const el = sliderRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  useEffect(() => {
    sliderRef.current?.scrollTo({ left: 0 })
    updateArrows()
  }, [filter, updateArrows])

  const scrollBy = (dir: number) => {
    const el = sliderRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  const filters: { key: ProjectFilter; label: string; count: number }[] = [
    { key: "all", label: t.filterAll, count: allProjects.length },
    { key: "studio", label: t.filterStudio, count: studioProjects.length },
    { key: "personal", label: t.filterPersonal, count: personalProjects.length },
  ]

  return (
    <section id="projects" className="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <SectionTitle title={t.navProjects} note={`${t.swipe} →`}>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-5">
            {filters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`text-sm font-semibold transition-colors ${
                  filter === f.key ? "link-underline" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f.label}
                <sup className="ml-0.5 text-[10px] font-medium tabular-nums">{f.count}</sup>
              </button>
            ))}
          </div>
          <div className="hidden sm:flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              disabled={!canLeft}
              aria-label="Previous"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-foreground/80 hover:bg-foreground hover:text-background transition-colors disabled:opacity-25 disabled:pointer-events-none"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollBy(1)}
              disabled={!canRight}
              aria-label="Next"
              className="flex items-center justify-center w-10 h-10 rounded-full border border-foreground/80 hover:bg-foreground hover:text-background transition-colors disabled:opacity-25 disabled:pointer-events-none"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </SectionTitle>

      <div
        ref={sliderRef}
        onScroll={updateArrows}
        className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-5 px-5 md:mx-0 md:px-0 pb-2"
      >
        {list.map((project, i) => (
          <ProjectCard
            key={project.title}
            index={i + 1}
            project={project}
            inDevelopment={inDevTitles.has(project.title)}
            t={t}
            onViewDetails={() => onSelect(project)}
          />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({
  project,
  index,
  onViewDetails,
  inDevelopment,
  t,
}: {
  project: Project
  index: number
  onViewDetails: () => void
  inDevelopment?: boolean
  t: Translation
}) {
  return (
    <WorkCard
      className="shrink-0 snap-start w-[78vw] sm:w-[300px] cursor-pointer"
      onClick={onViewDetails}
      image={project.image}
      status={inDevelopment || project.status ? project.status ?? t.inProgress : undefined}
      tag={project.company ?? t.personalProject}
      tagDark={Boolean(project.company)}
      title={project.title}
      index={index}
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
}

function ProjectModal({
  project,
  inDevelopment,
  onClose,
}: {
  project: Project
  inDevelopment: boolean
  onClose: () => void
}) {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]

  useEffect(() => {
    document.body.style.overflow = "hidden"
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [onClose])

  const details = [
    { label: t.company, value: project.company ?? t.personalProject },
    { label: t.status, value: project.status ?? (inDevelopment ? t.inProgress : t.released) },
    { label: t.timeline, value: project.date },
    { label: t.teamSize, value: project.team },
    { label: t.platforms, value: project.platforms || "—" },
  ]

  return (
    <div className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px] z-50 flex items-center justify-center p-3 md:p-6" onClick={onClose}>
      <div
        className="paper border border-foreground/15 rounded-lg shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 paper flex justify-between items-center px-6 md:px-8 py-4 border-b border-foreground/15">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">{project.title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex items-center justify-center w-9 h-9 rounded-full border border-foreground/80 hover:bg-foreground hover:text-background transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div className="md:col-span-2 space-y-8">
            <div className="aspect-video overflow-hidden rounded-md border border-foreground/15 bg-muted">
              <img
                src={withBase(project.image)}
                alt={project.title}
                loading="lazy"
                decoding="async"
                className="object-cover w-full h-full"
              />
            </div>

            <section>
              <h3 className="font-script text-3xl mb-1">{t.overview}</h3>
              <p className="leading-relaxed">{project.description}</p>
            </section>

            <section>
              <h3 className="font-script text-3xl mb-1">{t.myRole}</h3>
              <p className="text-sm font-semibold mb-3">{project.role}</p>
              <ul className="space-y-2">
                {(project.responsibilities || []).map((resp) => (
                  <li key={resp} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="text-muted-foreground">—</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="font-script text-3xl mb-1">{t.keyFeatures}</h3>
              <ul className="space-y-2">
                {(project.features || []).map((feature) => (
                  <li key={feature} className="flex gap-3 text-[15px] leading-relaxed">
                    <span className="text-muted-foreground">—</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <aside className="space-y-8">
            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{t.projectDetails}</h3>
              <dl className="border-t border-foreground/15">
                {details.map((d) => (
                  <div key={d.label} className="flex justify-between gap-4 py-2.5 border-b border-foreground/15 text-sm">
                    <dt className="text-muted-foreground">{d.label}</dt>
                    <dd className="font-semibold text-right">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{t.links}</h3>
              <div className="space-y-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 w-full rounded-full bg-foreground text-background py-2.5 text-sm font-semibold hover:bg-foreground/85 transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    {t.viewOnGitHub}
                  </a>
                )}
                {project.website && (
                  <a href={project.website} target="_blank" rel="noopener noreferrer" className="block text-sm font-semibold link-underline">
                    {t.visitWebsite}
                  </a>
                )}
                <StoreLinks links={project.storeLinks} size="md" />
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{t.technologies}</h3>
              <div className="flex flex-wrap gap-1.5">
                {project.technologies.map((tech) => (
                  <Chip key={tech}>{tech}</Chip>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
