import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/about/",
  title: "Daniil Chernov — About",
  description:
    "C# developer from Ekaterinburg in commercial development since 2023: .NET tooling, ASP.NET Core backends and Unity games. How I work, facts and experience.",
  image: "/images/og-home.jpg",
});

export default function AboutLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
