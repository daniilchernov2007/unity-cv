import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/contacts/",
  title: "Daniil Chernov — Contacts",
  description: "Contact Daniil Chernov, C# developer: Telegram, email and GitHub. Resumes for C# / .NET and Unity roles.",
  image: "/images/og-home.jpg",
});

export default function ContactsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
