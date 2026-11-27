import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/dotnet/",
  title: "Daniil Chernov — C# / .NET Developer",
  description:
    "C# / .NET developer: ASP.NET Core backends, PostgreSQL and Docker, internal .NET tooling and CI/CD automation. Own products in production.",
  image: "/images/og-dotnet.jpg",
});

export default function DotnetLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
