import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Daniil Chernov — Unity Developer",
  description:
    "Unity developer with about 3 years of commercial experience shipping mobile and WebGL games — from prototype to store release.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
