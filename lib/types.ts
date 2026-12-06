export type Project = {
  title: string
  role: string
  description: string
  technologies: string[]
  date: string
  team: string
  image: string
  github: string
  platforms?: string
  responsibilities?: string[]
  features?: string[]
  website?: string
  status?: string
  company?: string
  storeLinks?: {
    googlePlay?: string
    appStore?: string
    steam?: string
    xbox?: string
    playstation?: string
    yandexGames?: string
    appGallery?: string
    ruStore?: string
    itchIo?: string
  }
}

export type ProjectCollection = {
  published: Project[]
  inDevelopment: Project[]
}

export type DotnetProject = {
  id: string
  title: string
  role: string
  status: string
  description: string
  responsibilities: string[]
  features: string[]
  technologies: string[]
  website?: string
  github?: string
  image?: string
  imageCaption?: string
  websiteLabel?: string
  featured?: boolean
}

export type ExperienceItem = {
  company: string
  position: string
  duration: string
  responsibilities?: string[]
  tags?: string[]
}
