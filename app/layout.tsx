import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language";
import { SITE_ORIGIN } from "@/lib/site";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  ...pageMetadata({
    path: "/",
    title: "Daniil Chernov — C# Software Engineer",
    description:
      "C# developer in commercial work since 2023: .NET tools, ASP.NET Core backends and Unity games shipped to app stores.",
    image: "/images/og-home.jpg",
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
