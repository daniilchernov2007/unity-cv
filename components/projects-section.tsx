"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import type { ReactNode } from "react"
import { ChevronLeft, ChevronRight, Github, X } from "lucide-react"
import translations from "@/data/translations.json"
import { withBase } from "@/lib/site"
import type { Project } from "@/lib/types"
import { useLanguage } from "@/components/language"
import { Chip, SectionTitle } from "@/components/primitives"
import { StoreLinks } from "@/components/store-links"

export const PROJECT_CARD_CLASS = "shrink-0 snap-start w-[78vw] sm:w-[300px] cursor-pointer"

export type ProjectFilterOption<T extends string = string> = {
  key: T
  label: string
  count: number
}

export function ProjectsCarousel<T extends string = string>({
  id = "projects",
  title,
  note,
  filters,
  activeFilter,
  onFilterChange,
  resetKey,
  children,
}: {
  id?: string
  title: string
  note?: string
  filters?: ProjectFilterOption<T>[]
  activeFilter?: T
  onFilterChange?: (key: T) => void
  resetKey?: string | number
  children: ReactNode
}) {
  const [canLeft, setCanLeft] = useState(false)
  const [canRight, setCanRight] = useState(true)
  const sliderRef = useRef<HTMLDivElement>(null)

  const updateArrows = useCallback(() => {
    const el = sliderRef.current
    if (!el) return
    setCanLeft(el.scrollLeft > 4)
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4)
  }, [])

  useEffect(() => {
    sliderRef.current?.scrollTo({ left: 0 })
    updateArrows()
  }, [resetKey, updateArrows])

  useEffect(() => {
    updateArrows()
    window.addEventListener("resize", updateArrows)
    return () => window.removeEventListener("resize", updateArrows)
  }, [updateArrows])

  const scrollBy = (dir: number) => {
    const el = sliderRef.current
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" })
  }

  return (
    <section id={id} className="max-w-7xl mx-auto px-5 md:px-10 py-8 md:py-12">
      <SectionTitle title={title} note={note}>
        <div className="flex items-center gap-6">
          {filters && filters.length > 0 && onFilterChange && (
            <div className="flex items-center gap-5">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => onFilterChange(f.key)}
                  className={`text-sm font-semibold transition-colors ${
                    activeFilter === f.key ? "link-underline" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                  <sup className="ml-0.5 text-[10px] font-medium tabular-nums">{f.count}</sup>
                </button>
              ))}
            </div>
          )}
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
        {children}
      </div>
    </section>
  )
}

export type ProjectModalDetail = {
  label: string
  value: string
}

export type ProjectModalData = {
  title: string
  description: string
  role: string
  image?: string
  imageCaption?: string
  responsibilities?: string[]
  features?: string[]
  technologies: string[]
  details: ProjectModalDetail[]
  github?: string
  website?: string
  websiteLabel?: string
  storeLinks?: Project["storeLinks"]
}

export function ProjectModal({
  project,
  onClose,
}: {
  project: ProjectModalData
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

  const hasStoreLinks = Boolean(project.storeLinks && Object.values(project.storeLinks).some(Boolean))
  const hasLinks = Boolean(project.github || project.website || hasStoreLinks)

  return (
    <div
      className="fixed inset-0 bg-foreground/30 backdrop-blur-[2px] z-50 flex items-center justify-center p-3 md:p-6"
      onClick={onClose}
    >
      <div
        className="paper border border-foreground/15 rounded-lg shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 paper flex justify-between items-center px-6 md:px-8 py-4 border-b border-foreground/15">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight">{project.title}</h2>
          <button
            onClick={onClose}
            aria-label={language === "ru" ? "Закрыть" : "Close"}
            className="flex items-center justify-center w-9 h-9 rounded-full border border-foreground/80 hover:bg-foreground hover:text-background transition-colors shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
          <div className="md:col-span-2 space-y-8">
            {project.image && (
              <figure>
                <div className="aspect-video overflow-hidden rounded-md border border-foreground/15 bg-muted">
                  <img
                    src={withBase(project.image)}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="object-cover w-full h-full"
                  />
                </div>
                {project.imageCaption && (
                  <figcaption className="mt-2 text-xs text-muted-foreground">{project.imageCaption}</figcaption>
                )}
              </figure>
            )}

            <section>
              <h3 className="font-script text-3xl mb-1">{t.overview}</h3>
              <p className="leading-relaxed">{project.description}</p>
            </section>

            {(project.role || (project.responsibilities && project.responsibilities.length > 0)) && (
              <section>
                <h3 className="font-script text-3xl mb-1">{t.myRole}</h3>
                {project.role && <p className="text-sm font-semibold mb-3">{project.role}</p>}
                {project.responsibilities && project.responsibilities.length > 0 && (
                  <ul className="space-y-2">
                    {project.responsibilities.map((resp) => (
                      <li key={resp} className="flex gap-3 text-[15px] leading-relaxed">
                        <span className="text-muted-foreground">—</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            )}

            {project.features && project.features.length > 0 && (
              <section>
                <h3 className="font-script text-3xl mb-1">{t.keyFeatures}</h3>
                <ul className="space-y-2">
                  {project.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-[15px] leading-relaxed">
                      <span className="text-muted-foreground">—</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="space-y-8">
            {project.details.length > 0 && (
              <div>
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-3">{t.projectDetails}</h3>
                <dl className="border-t border-foreground/15">
                  {project.details.map((d) => (
                    <div key={d.label} className="flex justify-between gap-4 py-2.5 border-b border-foreground/15 text-sm">
                      <dt className="text-muted-foreground">{d.label}</dt>
                      <dd className="font-semibold text-right">{d.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {hasLinks && (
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
                    <a
                      href={project.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm font-semibold link-underline"
                    >
                      {project.websiteLabel ?? t.visitWebsite}
                    </a>
                  )}
                  <StoreLinks links={project.storeLinks} size="md" />
                </div>
              </div>
            )}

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
