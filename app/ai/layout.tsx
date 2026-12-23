import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  path: "/ai/",
  title: "Daniil Chernov | AI / AI-Native Developer",
  description:
    "AI and AI-native developer with 4+ years of C# / .NET experience: local LLMs (Ollama, Whisper), LLM integrations, automation tools, Go, ASP.NET Core, PostgreSQL, Docker, Claude Code, Cursor and MCP.",
  image: "/images/og-dotnet.jpg",
});

export default function AiLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
