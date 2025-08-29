"use client";

import Link from 'next/link';
import Image from "next/image";
import { useState } from 'react';

interface NavItem {
  name: string;
  path?: string;
  children?: NavItem[];
}

interface SidebarProps {
  navItems: NavItem[];
}

const Sidebar = ({ navItems }: SidebarProps) => {
  return (
    <div className="h-screen w-70 left-0 top-0 bg-[#111111] text-white flex flex-col scroll-custom">
      <div className="p-4 border-b border-[#171717] flex justify-center items-center pr-10">
        <Image src="/logo.png" alt="ArtEngine" width={100} height={100} />
        <div className="flex text-[19px] ml-[-40px] mt-10 text-shadow">ArtEngine</div>
      </div>

      <nav className="flex-1 overflow-y-auto">
        <ul className="py-2">
          {navItems.map((item, index) => (
            <NavItemComponent key={index} item={item} level={0} />
          ))}
        </ul>
      </nav>
    </div>
  );
};

const NavItemComponent = ({ item, level }: { item: NavItem; level: number }) => {
  const [isOpen, setIsOpen] = useState(false);
  const hasChildren = item.children && item.children.length > 0;

  const toggleOpen = () => {
    if (hasChildren) {
      setIsOpen(!isOpen);
    }
  };

  return (
    <li className="relative ">
      {item.path ? (
        <Link href={item.path}>
          <div
            className={`flex items-center px-4 py-3 hover:bg-[#171717] transition-colors cursor-pointer text-[12px]`}
            style={{ paddingLeft: `${level * 16 + 32}px` }}
            onClick={toggleOpen}
          >
            {item.name}
          </div>
        </Link>
      ) : (
        <div
          className={`flex items-center px-4 py-3 hover:bg-[#171717] transition-colors cursor-pointer text-[12px]`}
          style={{ paddingLeft: `${level * 16 + 32}px` }}
          onClick={toggleOpen}
        >
          {item.name}
        </div>
      )}

      {hasChildren && isOpen && (
        <ul className="bg-[#17171790]">
          {item.children!.map((child, index) => (
            <NavItemComponent key={index} item={child} level={level + 1} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default Sidebar;
