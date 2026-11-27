import type { ReactNode } from "react"

export function HandArrow({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 90" fill="none" className={className} aria-hidden>
      <path
        d="M22 4c14 6 22 18 12 28-8 8-20 2-14-8 6-9 22-2 24 14 2 14-6 30-14 44"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M22 72l8 14 12-11" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function HandUnderline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 14" fill="none" preserveAspectRatio="none" className={className} aria-hidden>
      <path d="M2 9c40-6 90-8 196-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function SectionTitle({ title, note, children }: { title: string; note?: string; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
      <div className="relative">
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">{title}</h2>
        <HandUnderline className="w-full h-3 mt-1 text-foreground/70" />
        {note && (
          <span className="block mt-2 sm:mt-0 sm:absolute sm:-right-4 sm:translate-x-full sm:-top-2 font-script text-3xl text-foreground/80 -rotate-3 sm:-rotate-6 whitespace-nowrap">
            {note}
          </span>
        )}
      </div>
      {children}
    </div>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return <span className="text-xs px-2.5 py-1 rounded-full border border-foreground/25">{children}</span>
}
