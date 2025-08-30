"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface NavItem {
  name: string;
  path?: string;
  children?: NavItem[];
}

const navItems = [
  {
    name: "Home",
    path: "/",
  },
  {
    name: "Getting Started",
    children: [
      {
        name: "Installation",
        children: [
          { name: "System Requirements", path: "/about" },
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

const Sidebar = ({ state, setState }: { state: Boolean, setState: () => void  }) => {
  return (<>
    <div className={`bg-[var(--lighter)] dark:bg-[var(--darker)] h-screen w-screen md:w-80 left-0 fixed top-10 z-50 flex flex-col scroll-custom duration-175 ${state ? 'ml-0' : 'ml-[-100%]'}`}>
      <div className="border-[var(--light-accent)] dark:border-[var(--dark-accent)] p-4 border-b-2  flex justify-center items-center pr-10">
        <Image src="/logo.png" alt="ArtEngine" width={100} height={100} />
        <div className="flex text-[30px] ml-[-40px] mt-10 text-shadow">ArtEngine</div>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <ul className="py-2">
          {navItems.map((item, index) => (
            <NavItemComponent key={index} item={item} level={0} setState={setState} />
          ))}
        </ul>
      </nav>
    </div>
    <div className={`h-[100%] duration-175 min-w-0 ${!state ? 'w-0' : 'w-0 md:w-80 md:min-w-80'}`}></div>
  </>);
};

const NavItemComponent = ({ item, level, setState }: { item: NavItem; level: number, setState: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const toggleOpen = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <li className="relative">
      {item.path ? (
        <Link href={item.path} onClick={setState}>
          <div
            className={`hover:bg-[var(--light)] dark:hover:bg-[var(--dark)] flex items-center px-4 py-3 transition-colors cursor-pointer text-[18px]`}
            style={{ paddingLeft: `${level * 16 + 32}px` }}
            onClick={toggleOpen}
          >
            {item.name}
          </div>
        </Link>
      ) : (
        <div
          className={`hover:bg-[var(--light)] dark:hover:bg-[var(--dark)] flex items-center px-4 py-3 transition-colors cursor-pointer text-[18px]`}
          style={{ paddingLeft: `${level * 16 + 32}px` }}
          onClick={toggleOpen}
        >
          {item.name}
        </div>
      )}

      {hasChildren && isOpen && (
        <ul className="bg-[#00000020]">
          {item.children!.map((child, index) => (
            <NavItemComponent key={index} item={child} level={level + 1} setState={setState} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default Sidebar;
