import React from "react";
import type { Metadata } from "next";
import { Pixelify_Sans } from "next/font/google"
import { ThemeProvider } from "next-themes";
import Panel from "@/components/Panel";
import Page from "@/components/Page";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArtEngine",
  description: "Lightweight 2D game engine",
};

const font = Pixelify_Sans({ weight: "400" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <html lang="en" suppressHydrationWarning>
    <body className={`${font.className} antialiased bg-[var(--light)] dark:bg-[var(--dark)]`}>
      <ThemeProvider enableSystem={true} defaultTheme="system">
        <div className="flex justify-center items-center">
          <Panel />
          <Page>{children}</Page>
        </div>
      </ThemeProvider>
    </body>
  </html>;
}
