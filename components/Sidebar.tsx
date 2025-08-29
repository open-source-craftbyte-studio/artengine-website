"use client";

import Link from 'next/link';
import { useState } from 'react';

interface NavItem {
  name: string;
  path?: string;
  icon?: React.ReactNode;
  children?: NavItem[];
}

interface SidebarProps {
  logo: React.ReactNode;
  navItems: NavItem[];
}

const Sidebar = ({ logo, navItems }: SidebarProps) => {
  return (
    <div className="h-screen w-64 fixed left-0 top-0 bg-gray-800 text-white flex flex-col">
      {/* Logo section */}
      <div className="p-4 border-b border-gray-700">
        {logo}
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
    <li className="relative">
      {item.path ? (
        <Link href={item.path}>
          <div
            className={`flex items-center px-4 py-3 hover:bg-gray-700 transition-colors cursor-pointer`}
            style={{ paddingLeft: `${level * 16 + 16}px` }}
            onClick={toggleOpen}
          >
            {item.icon && <span className="mr-3">{item.icon}</span>}
            <span>{item.name}</span>
            {hasChildren && (
              <span className="ml-auto transition-transform">
                {isOpen ? '▼' : '▶'}
              </span>
            )}
          </div>
        </Link>
      ) : (
        <div
          className={`flex items-center px-4 py-3 hover:bg-gray-700 transition-colors cursor-pointer`}
          style={{ paddingLeft: `${level * 16 + 16}px` }}
          onClick={toggleOpen}
        >
          {item.icon && <span className="mr-3">{item.icon}</span>}
          <span>{item.name}</span>
          {hasChildren && (
            <span className="ml-auto transition-transform">
              {isOpen ? '▼' : '▶'}
            </span>
          )}
        </div>
      )}

      {hasChildren && isOpen && (
        <ul className="bg-gray-800">
          {item.children!.map((child, index) => (
            <NavItemComponent key={index} item={child} level={level + 1} />
          ))}
        </ul>
      )}
    </li>
  );
};

export default Sidebar;
