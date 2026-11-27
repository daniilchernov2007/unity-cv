import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/unity/",
  title: "Daniil Chernov — Unity Developer",
  description:
    "Unity developer with about 3 years of commercial experience shipping mobile and WebGL games — from prototype to store release.",
  image: "/images/og-unity.jpg",
});

export default function UnityLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
