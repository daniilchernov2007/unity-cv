import employment from "@/data/employment.json"
import crmExperience from "@/data/crm-experience.json"

const monthFormat = (language: string) => new Intl.DateTimeFormat(
  language === "ru" ? "ru-RU" : "en-US",
  { month: "long", year: "numeric", timeZone: "UTC" },
)

type Employer = keyof typeof employment

export function employmentPeriod(employer: Employer, language: string) {
  const { start, end } = employment[employer]
  const format = monthFormat(language)
  return `${format.format(new Date(start + "-01T00:00:00Z"))} – ${format.format(new Date(end + "-01T00:00:00Z"))}`
}

export function withCrmExperience<T extends { company: string; duration: string }>(roles: T[], language: string) {
  const crm = crmExperience[language === "ru" ? "ru" : "en"]
  return [
    ...roles.map(role => Object.hasOwn(employment, role.company)
      ? { ...role, duration: employmentPeriod(role.company as Employer, language) }
      : role),
    { ...crm, duration: employmentPeriod("Pravovoy Kapital", language) },
  ]
}

function monthIndex(value: string) {
  const [year, month] = value.split("-").map(Number)
  return year * 12 + month - 1
}

export function experienceDuration(language: string, unityOnly = false) {
  const employers: Employer[] = ["CarrotHood", "PatternMasters"]
  if (!unityOnly) employers.push("Pravovoy Kapital")

  const months = new Set<number>()
  for (const employer of employers) {
    const { start, end } = employment[employer]
    for (let month = monthIndex(start); month <= monthIndex(end); month++) {
      months.add(month)
    }
  }

  const locale = language === "ru" ? "ru-RU" : "en-US"
  const years = Math.floor(months.size / 12)
  const remainder = months.size % 12
  const format = (count: number, unit: "year" | "month") =>
    new Intl.NumberFormat(locale, { style: "unit", unit, unitDisplay: "long" }).format(count)
  return [years && format(years, "year"), remainder && format(remainder, "month")].filter(Boolean).join(" ")
}
