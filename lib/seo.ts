import type { Metadata } from "next"
import { SITE_ORIGIN, withBase } from "./site"

type PageSeo = {
  path: string
  title: string
  description: string
  image: string
}

export function pageMetadata({ path, title, description, image }: PageSeo): Metadata {
  const url = SITE_ORIGIN + withBase(path)
  const ogImage = withBase(image)

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "Daniil Chernov",
      locale: "en_US",
      url,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  }
}
