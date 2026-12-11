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
      "C# developer with experience in ASP.NET Core, .NET release tools and commercial Unity games.",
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
