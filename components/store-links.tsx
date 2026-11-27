import { FaGooglePlay, FaAppStoreIos, FaSteam, FaXbox, FaPlaystation, FaItchIo } from "react-icons/fa"
import { SiHuawei } from "react-icons/si"
import { TbBrandRust } from "react-icons/tb"
import type { Project } from "@/lib/types"

export function StoreLinks({ links, size = "sm" }: { links?: Project["storeLinks"]; size?: "sm" | "md" }) {
  if (!links) return null

  const iconClass = `${size === "sm" ? "w-4 h-4" : "w-5 h-5"} text-muted-foreground hover:text-foreground transition-colors`
  const stop = (e: React.MouseEvent) => e.stopPropagation()
  const items: { href?: string; title: string; icon: React.ReactNode }[] = [
    { href: links.googlePlay, title: "Google Play", icon: <FaGooglePlay className={iconClass} /> },
    { href: links.appStore, title: "App Store", icon: <FaAppStoreIos className={iconClass} /> },
    { href: links.steam, title: "Steam", icon: <FaSteam className={iconClass} /> },
    { href: links.xbox, title: "Xbox", icon: <FaXbox className={iconClass} /> },
    { href: links.playstation, title: "PlayStation", icon: <FaPlaystation className={iconClass} /> },
    {
      href: links.yandexGames,
      title: "Yandex Games",
      icon: (
        <img
          src="https://yastatic.net/s3/doc-binary/src/support/games/en/files/logo-en-short.svg"
          alt="Yandex Games"
          className={`${size === "sm" ? "w-12 h-4" : "w-16 h-5"} grayscale opacity-60 hover:opacity-100 transition-opacity`}
        />
      ),
    },
    { href: links.appGallery, title: "AppGallery", icon: <SiHuawei className={iconClass} /> },
    { href: links.ruStore, title: "RuStore", icon: <TbBrandRust className={iconClass} /> },
    { href: links.itchIo, title: "itch.io", icon: <FaItchIo className={iconClass} /> },
  ]

  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {items
        .filter((item) => item.href)
        .map((item) => (
          <a key={item.title} href={item.href} target="_blank" rel="noopener noreferrer" title={item.title} onClick={stop}>
            {item.icon}
          </a>
        ))}
    </div>
  )
}
