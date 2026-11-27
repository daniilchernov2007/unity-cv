import type { ExperienceItem } from "@/lib/types"

export function ExperienceList({ items }: { items: ExperienceItem[] }) {
  return (
    <div className="border-t border-foreground/20">
      {items.map((exp) => (
        <div key={exp.company} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 py-10 border-b border-foreground/20">
          <div className="md:col-span-4">
            <h3 className="text-3xl md:text-4xl font-extrabold tracking-tight">{exp.company}</h3>
            <p className="font-semibold mt-2">{exp.position}</p>
            <p className="font-script text-2xl text-muted-foreground mt-1">{exp.duration}</p>
          </div>
          {exp.responsibilities && exp.responsibilities.length > 0 ? (
            <ul className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-3 content-start">
              {exp.responsibilities.map((task) => (
                <li key={task} className="flex gap-3 text-[15px] leading-relaxed">
                  <span className="text-muted-foreground">—</span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="md:col-span-8 flex flex-wrap content-start md:content-center gap-2">
              {(exp.tags || []).map((tag) => (
                <span key={tag} className="text-xs px-2.5 py-1 rounded-full border border-foreground/25">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
