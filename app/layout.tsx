import React from "react";
import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google"
import "./globals.css";
import Sidebar from "@/components/Sidebar";
const pressStart2P = Press_Start_2P({ weight: "400" })

export const metadata: Metadata = {
  title: "ArtEngine",
  description: "Lightweight 2D game engine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: '🏠',
    },
    {
      name: 'Products',
      icon: '🛒',
      children: [
        {
          name: 'All Products',
          path: '/products',
        },
        {
          name: 'Categories',
          path: '/categories',
        },
        {
          name: 'Inventory',
          icon: '📦',
          children: [
            {
              name: 'Stock Levels',
              path: '/inventory/stock',
            },
            {
              name: 'Warehouses',
              path: '/inventory/warehouses',
            },
          ],
        },
      ],
    },
    {
      name: 'Customers',
      path: '/customers',
      icon: '👥',
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: '⚙️',
    },
  ];

  return (
    <html lang="en">
      <body className={`${pressStart2P.className} antialiased`}>
        <div className="flex">
          <Sidebar
            logo={<h1 className="text-xl font-bold">MyLogo</h1>}
            navItems={navItems}
          />
          <div>{children}</div>
        </div>
      </body>
    </html>
  );
}
