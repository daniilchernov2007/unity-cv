"use client"

import { useRef } from "react"
import type { DotnetProject } from "@/lib/types"
import { WorkCard, CardChips, CardArrow } from "@/components/work-card"
import { Chip } from "@/components/primitives"
import { useLanguage } from "@/components/language"

export function DotnetCard({ project, index, visitLabel }: { project: DotnetProject; index: number; visitLabel: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { language } = useLanguage()
  return (
    <div className="relative shrink-0 snap-start w-[78vw] sm:w-[300px]">
      <WorkCard image={project.image} tag={project.status} title={project.title} index={index}
        meta={project.role} description={project.description}
        footer={<><CardChips items={project.technologies.slice(0, 2)} /><CardArrow /></>} />
      <button onClick={() => dialog.current?.showModal()} aria-label={project.title} aria-haspopup="dialog"
        className="absolute inset-0 rounded-md hover:ring-1 hover:ring-foreground/35" />
      <dialog ref={dialog} aria-label={project.title}
        className="paper text-foreground m-auto p-6 md:p-9 rounded-lg w-[min(92vw,42rem)] max-h-[90vh] overflow-y-auto backdrop:bg-black/30">
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-black tracking-tight text-3xl">{project.title}</h2>
          <button onClick={() => dialog.current?.close()} className="text-2xl px-2" aria-label={language === "ru" ? "Закрыть" : "Close"}>×</button>
        </div>
        <p className="mt-4 leading-relaxed">{project.description}</p>
        <ul className="mt-4 list-disc pl-5 space-y-2">{project.highlights.map(item => <li key={item}>{item}</li>)}</ul>
        <div className="mt-6 flex flex-wrap gap-2">{project.technologies.map(tech => <Chip key={tech}>{tech}</Chip>)}</div>
        {project.website && <a className="inline-block mt-5 link-underline" href={project.website}>{visitLabel} ↗</a>}
      </dialog>
    </div>
  )
}
