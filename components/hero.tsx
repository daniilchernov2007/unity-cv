"use client"

import { useEffect, useRef, useState, type ReactNode } from "react"
import { FaTelegramPlane } from "react-icons/fa"
import translations from "@/data/translations.json"
import { EMAIL, GITHUB, PHOTO_SRC, TELEGRAM, formatAge, getAge } from "@/lib/site"
import { useLanguage } from "@/components/language"
import { HandArrow } from "@/components/primitives"

type HeroStatData = { value: string; label: string; small?: boolean }

export function Hero({
  title,
  about,
  stack,
  stats = [],
  actions,
  compact,
}: {
  title: string
  about: string
  stack: string[]
  stats?: HeroStatData[]
  actions: ReactNode
  compact?: boolean
}) {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]

  if (compact) {
    return (
      <header id="top" className="max-w-7xl mx-auto px-5 md:px-10 pt-20 md:pt-24 pb-4">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <p className="font-script text-2xl">{t.name} · {t.location}</p>
            <h1 className="mt-1 text-3xl sm:text-5xl font-black tracking-tight">{title}</h1>
            <p className="mt-3 max-w-3xl text-sm md:text-base leading-relaxed">{about}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">{actions}</div>
            <details className="mt-3 text-sm text-muted-foreground">
              <summary className="cursor-pointer w-fit">{language === "ru" ? "Стек и опыт" : "Stack and experience"}</summary>
              <p className="mt-2">{stack.join(" · ")}</p>
              <p className="mt-1">{stats.map(stat => stat.value + " " + stat.label).join(" · ")}</p>
            </details>
          </div>
          <img src={PHOTO_SRC} alt="" className="hidden md:block pencil w-36 h-44 object-contain" />
        </div>
      </header>
    )
  }

  return (
    <header id="top" className={`relative max-w-7xl mx-auto px-5 md:px-10 pt-16 ${compact ? "" : "lg:min-h-screen"}`}>
      <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 ${compact ? "" : "lg:min-h-[calc(100vh-4rem)]"}`}>
        <div className={`lg:col-span-7 flex flex-col justify-center relative z-10 ${compact ? "py-8" : "py-10 lg:py-12"}`}>
          <div className="relative self-start">
            <h1 className="font-black tracking-tighter leading-[0.85] text-[clamp(4.5rem,12vw,10.5rem)]">{t.hello}</h1>
            <p className="text-2xl md:text-3xl font-bold tracking-tight mt-3">{t.iAm}</p>

            <div className="hidden md:flex absolute -right-6 top-[calc(100%-3.25rem)] flex-col items-center -rotate-6 text-foreground/85">
              <span className="font-script text-4xl leading-none whitespace-nowrap">{t.aboutMe}</span>
              <HandArrow className="w-9 h-14 mt-1" />
            </div>
          </div>

          <p className={`text-lg md:text-xl font-bold ${compact ? "mt-10" : "mt-10 md:mt-14"}`}>
            {title} · {formatAge(getAge(), language)} · {t.location}
          </p>
          <p className="text-[15px] md:text-[17px] leading-[1.75] md:text-justify hyphens-auto mt-3 max-w-[38rem]">{about}</p>

          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground mt-5 max-w-[38rem] leading-6">
            {stack.join("  /  ")}
          </p>

          <div className="flex flex-wrap items-center gap-x-7 gap-y-4 mt-8">{actions}</div>

          {stats.length > 0 && (
            <div className="grid grid-cols-3 max-w-[38rem] mt-10 border-t border-foreground/20">
              {stats.map((stat) => (
                <HeroStat key={stat.label} {...stat} />
              ))}
            </div>
          )}
        </div>

        <div className={`lg:col-span-5 relative items-end justify-center lg:justify-end ${compact ? "hidden lg:flex" : "flex"}`}>
          <Portrait compact={compact} />
        </div>
      </div>
    </header>
  )
}

function HeroStat({ value, label, small }: HeroStatData) {
  return (
    <div className="pt-4 pr-4">
      <p className={`font-extrabold tracking-tight ${small ? "text-sm md:text-base leading-9 md:leading-10" : "text-3xl md:text-4xl"}`}>
        {value}
      </p>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  )
}

function Portrait({ compact }: { compact?: boolean }) {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]
  const [hasPhoto, setHasPhoto] = useState(true)
  const imgRef = useRef<HTMLImageElement>(null)
  const sizing = compact ? "max-w-[16rem] lg:max-w-none lg:h-[min(58vh,520px)]" : "max-w-md lg:max-w-none"

  useEffect(() => {
    const img = imgRef.current
    if (img && img.complete && img.naturalWidth === 0) setHasPhoto(false)
  }, [])

  if (!hasPhoto) {
    return (
      <div className="relative w-full max-w-md lg:max-w-none aspect-[4/5] lg:aspect-auto lg:h-[min(86vh,760px)] lg:w-[110%] flex items-center justify-center">
        <div className="absolute inset-0 hatching" />
        <span className="relative font-script text-3xl -rotate-6 bg-background/70 px-3 py-1 rounded">{t.photoSoon}</span>
      </div>
    )
  }

  return (
    <img
      ref={imgRef}
      src={PHOTO_SRC}
      alt={t.name}
      onError={() => setHasPhoto(false)}
      width={1201}
      height={1609}
      className={`pencil w-full object-contain object-bottom select-none pointer-events-none ${sizing} ${
        compact ? "" : "lg:w-[110%] lg:h-[min(90vh,800px)]"
      }`}
    />
  )
}

function externalProps(href: string) {
  return href.startsWith("http")
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {}
}

export function PillLink({
  href,
  children,
  outline,
  download,
}: {
  href: string
  children: ReactNode
  outline?: boolean
  download?: boolean
}) {
  return (
    <a
      href={href}
      download={download}
      {...externalProps(href)}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
        outline ? "border border-foreground hover:bg-foreground hover:text-background" : "bg-foreground text-background hover:bg-foreground/85"
      }`}
    >
      {children}
    </a>
  )
}

export function TextLink({ href, children, download }: { href: string; children: ReactNode; download?: boolean }) {
  return (
    <a href={href} download={download} {...externalProps(href)} className="text-sm font-semibold link-underline hover:opacity-70">
      {children}
    </a>
  )
}

export function ContactActions({
  children,
  links,
  stack,
}: {
  children?: ReactNode
  links?: ReactNode
  stack?: boolean
}) {
  const { language } = useLanguage()
  const t = translations[language as keyof typeof translations]

  return (
    <>
      <PillLink href={TELEGRAM}>
        <FaTelegramPlane className="h-4 w-4" />
        {t.writeTelegram}
      </PillLink>
      {children}
      {stack && <span className="basis-full" aria-hidden />}
      {links}
      <TextLink href={GITHUB}>GitHub</TextLink>
      <TextLink href={`mailto:${EMAIL}`}>Email</TextLink>
    </>
  )
}
