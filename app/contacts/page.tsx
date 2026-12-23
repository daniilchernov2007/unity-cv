"use client"

import { Download } from "lucide-react"
import siteText from "@/data/site.json"
import { RESUME_AI, RESUME_DOTNET, RESUME_UNITY } from "@/lib/site"
import { useLanguage, usePageMeta } from "@/components/language"
import { Nav } from "@/components/nav"
import { ContactsSection } from "@/components/contacts"
import { PillLink } from "@/components/hero"

const PAGE_META = {
  en: {
    title: "Daniil Chernov — Contacts",
    description: "Contact Daniil Chernov, C# developer: Telegram, email and GitHub. Resumes for C# / .NET and Unity roles.",
  },
  ru: {
    title: "Даниил Чернов — Контакты",
    description: "Связаться с Даниилом Черновым, C#-разработчиком: Telegram, почта и GitHub. Резюме для C# / .NET и Unity.",
  },
}

export default function ContactsPage() {
  const { language } = useLanguage()
  const t = siteText[language as keyof typeof siteText]

  usePageMeta(PAGE_META)

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Nav />
      <ContactsSection heading={t.workTogether} note={t.writeMe} as="h1" top="pt-28 md:pt-40">
        <p className="text-lg mt-14 max-w-[38rem]">{t.contacts.formatLine}</p>
        <div className="mt-10">
          <h2 className="text-xs uppercase tracking-widest text-muted-foreground">{t.contacts.resumes}</h2>
          <div className="flex flex-wrap gap-4 mt-4">
            <PillLink href={RESUME_AI} download outline>
              <Download className="h-4 w-4" />
              {t.contacts.resumeAi}
            </PillLink>
            <PillLink href={RESUME_DOTNET} download outline>
              <Download className="h-4 w-4" />
              {t.contacts.resumeDotnet}
            </PillLink>
            <PillLink href={RESUME_UNITY} download outline>
              <Download className="h-4 w-4" />
              {t.contacts.resumeUnity}
            </PillLink>
          </div>
        </div>
      </ContactsSection>
    </div>
  )
}
