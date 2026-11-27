export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || ""

export const SITE_ORIGIN = "https://daniilchernov2007.github.io"

export function withBase(src: string) {
  return src.startsWith("/") ? BASE_PATH + src : src
}

export function siteUrl(path: string) {
  return SITE_ORIGIN + withBase(path)
}

export const ROUTES = {
  home: "/",
  dotnet: "/dotnet/",
  unity: "/unity/",
  about: "/about/",
  contacts: "/contacts/",
} as const

export type PageKey = keyof typeof ROUTES

export const PHOTO_SRC = withBase("/images/me.webp")
export const TELEGRAM = "https://t.me/potero"
export const GITHUB = "https://github.com/daniilchernov2007"
export const EMAIL = "daniilchernov1994@gmail.com"
export const RESUME_DOTNET = withBase("/resume/daniil-chernov-csharp.pdf")
export const RESUME_UNITY = withBase("/resume/daniil-chernov-unity.pdf")

const BIRTH_DATE = new Date(2001, 6, 9)
const CAREER_START = new Date(2023, 7, 1)

function pluralYearsRu(years: number) {
  const d = years % 10
  const h = years % 100
  return h >= 11 && h <= 14 ? "лет" : d === 1 ? "год" : d >= 2 && d <= 4 ? "года" : "лет"
}

export function getAge() {
  const now = new Date()
  let age = now.getFullYear() - BIRTH_DATE.getFullYear()
  if (
    now.getMonth() < BIRTH_DATE.getMonth() ||
    (now.getMonth() === BIRTH_DATE.getMonth() && now.getDate() < BIRTH_DATE.getDate())
  ) {
    age--
  }
  return age
}

export function formatAge(age: number, language: string) {
  if (language !== "ru") return `${age} y.o.`
  return `${age} ${pluralYearsRu(age)}`
}

export function getCareerYears() {
  const years = (Date.now() - CAREER_START.getTime()) / (365.25 * 24 * 3600 * 1000)
  return Math.round(years)
}

export function formatYears(years: number, language: string) {
  if (language !== "ru") return String(years)
  return `${years} ${pluralYearsRu(years)}`
}
