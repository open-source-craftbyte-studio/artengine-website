import React from "react";
import type { Metadata } from "next";
import { Pixelify_Sans } from "next/font/google"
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
  return <html lang="en">
    <body className={`${font.className} antialiased`}>
    <div className="flex justify-center items-center">
      <Panel />
      <Page>{children}</Page>
    </div>
    </body>
  </html>;
}
