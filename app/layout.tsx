import React from "react";
import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google"
import Sidebar from "@/components/Sidebar";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArtEngine",
  description: "Lightweight 2D game engine",
};

const pressStart2P = Press_Start_2P({ weight: "400" })

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    {
      name: "Introduction",
      children: [
        { name: "About", path: "/" },
        { name: "Why Choose This Engine", path: "/" },
        { name: "Comparison", path: "/" }
      ]
    },
    {
      name: "Getting Started",
      children: [
        {
          name: "Installation",
          children: [
            { name: "System Requirements", path: "/" },
            { name: "Project Setup", path: "/" }
          ]
        },
        {
          name: "Quick Start",
          children: [
            { name: "Creating a Scene", path: "/" },
            { name: "Adding Objects", path: "/" }
          ]
        }
      ]
    },
    {
      name: "Tutorials",
      children: [
        {
          name: "Animation",
          children: [
            { name: "Keyframes", path: "/" },
            { name: "Sprite Sheets", path: "" }
          ]
        },
        {
          name: "Collisions",
          children: [
            { name: "Rectangle-Based", path: "/" },
            { name: "Pixel-Perfect", path: "/" }
          ]
        }
      ]
    },
    {
      name: "API Reference",
      children: [
        {
          name: "Core Classes",
          children: [
            { name: "Scene", path: "/" },
            { name: "GameObject", path: "/" }
          ]
        },
        {
          name: "Systems",
          children: [
            { name: "Rendering", path: "/" },
            { name: "Physics", path: "/" }
          ]
        }
      ]
    },
    {
      name: "Advanced",
      children: [
        { name: "Shaders", path: "/" },
        {
          name: "Optimization",
          children: [
            { name: "Object Pooling", path: "/" },
            { name: "Batch Rendering", path: "/" }
          ]
        }
      ]
    },
    {
      name: "Support",
      children: [
        { name: "FAQ", path: "/" },
        { name: "Report Bugs", path: "/" },
        { name: "Roadmap", path: "/" }
      ]
    }
  ];

  return (
    <html lang="en">
      <body className={`${pressStart2P.className} antialiased`}>
        <div className="flex">
          <Sidebar navItems={navItems}/>
          <main className="p-4">{children}</main>
        </div>
      </body>
    </html>
  );
}
