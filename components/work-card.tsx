"use client"

import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowUpRight } from "lucide-react"
import { withBase } from "@/lib/site"
import { Chip } from "@/components/primitives"

type WorkCardProps = {
  title: string
  description: string
  tag: string
  href?: string
  className?: string
  image?: string
  status?: string
  tagDark?: boolean
  index?: number
  meta?: string
  footer?: ReactNode
  onClick?: () => void
}

export function CardArrow() {
  return <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-foreground transition-colors" />
}

export function CardChips({ items }: { items: string[] }) {
  return (
    <span className="flex flex-wrap gap-1.5 min-w-0">
      {items.map((item) => (
        <Chip key={item}>{item}</Chip>
      ))}
    </span>
  )
}

export function WorkCard({
  title,
  description,
  tag,
  href,
  className = "",
  image,
  status,
  tagDark,
  index,
  meta,
  footer,
  onClick,
}: WorkCardProps) {
  const body = (
    <>
      <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-foreground/15 bg-muted">
        {image ? (
          <img
            src={withBase(image)}
            alt={title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="absolute inset-0 hatching" />
        )}
        {status && (
          <span className="absolute top-3 left-3 bg-background/90 text-foreground text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded">
            {status}
          </span>
        )}
        <span
          className={`absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-wider px-2 py-1 rounded ${
            tagDark ? "bg-foreground text-background" : "bg-background/90 text-foreground border border-foreground/20"
          }`}
        >
          {tag}
        </span>
      </div>
      <div className="order-first flex items-baseline justify-between gap-3 mb-2">
        <h3 className="font-bold text-lg leading-tight truncate group-hover:link-underline">{title}</h3>
        {index !== undefined && (
          <span className="text-xs text-muted-foreground tabular-nums shrink-0">{String(index).padStart(2, "0")}</span>
        )}
      </div>
      {meta && <p className="text-xs text-muted-foreground mt-1 truncate">{meta}</p>}
      <p className="text-sm leading-relaxed mt-2 line-clamp-2 text-foreground/80">{description}</p>
      {footer && <div className="flex items-center justify-between gap-3 mt-auto pt-3 border-t border-foreground/10">{footer}</div>}
    </>
  )

  const classes = `group flex flex-col ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {body}
      </Link>
    )
  }

  return (
    <article className={classes} onClick={onClick}>
      {body}
    </article>
  )
}
