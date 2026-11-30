
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gaurav Sheoran | Frontend Engineer",
  description:
    "Gaurav Sheoran — Frontend Engineer building scalable digital products with React, TypeScript and Next.js.",
  keywords: [
    "Gaurav Sheoran",
    "Frontend Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
