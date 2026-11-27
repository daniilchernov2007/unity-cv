"use client"

import type { ReactNode } from "react"
import { Github, Mail, ArrowUpRight } from "lucide-react"
import { FaTelegramPlane } from "react-icons/fa"
import siteText from "@/data/site.json"
import { EMAIL, GITHUB, TELEGRAM } from "@/lib/site"
import { useLanguage } from "@/components/language"

export function ContactLinks() {
  const links = [
    { href: TELEGRAM, label: "Telegram", value: "@potero", icon: <FaTelegramPlane className="h-5 w-5" /> },
    { href: `mailto:${EMAIL}`, label: "Email", value: EMAIL, icon: <Mail className="h-5 w-5" /> },
    { href: GITHUB, label: "GitHub", value: "daniilchernov2007", icon: <Github className="h-5 w-5" /> },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 mt-16 border-t border-foreground/20">
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-4 py-6 md:pr-8 border-b md:border-b-0 border-foreground/20"
        >
          <span className="flex items-center gap-3">
            {link.icon}
            <span>
              <span className="block text-xs uppercase tracking-widest text-muted-foreground">{link.label}</span>
              <span className="block font-semibold group-hover:link-underline break-all">{link.value}</span>
            </span>
          </span>
          <ArrowUpRight className="h-5 w-5 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      ))}
    </div>
  )
}

export function ContactsSection({
  heading,
  note,
  top = "pt-20 md:pt-28",
  as = "h2",
  children,
}: {
  heading: string
  note?: string
  top?: string
  as?: "h1" | "h2"
  children?: ReactNode
}) {
  const { language } = useLanguage()
  const t = siteText[language as keyof typeof siteText]
  const Heading = as

  return (
    <section id="contacts" className={`max-w-7xl mx-auto px-5 md:px-10 ${top} pb-10`}>
      <div className="relative inline-block">
        <Heading className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9] max-w-4xl">{heading}</Heading>
        {note && (
          <span className="hidden md:block absolute -bottom-10 right-10 font-script text-4xl -rotate-6 text-foreground/80">
            {note} ↓
          </span>
        )}
      </div>
      {children}
      <ContactLinks />
      <p className="text-xs text-muted-foreground mt-16">
        © {new Date().getFullYear()} {t.name}
      </p>
    </section>
  )
}
