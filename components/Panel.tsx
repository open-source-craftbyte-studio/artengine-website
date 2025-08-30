"use client";

import React, { useState } from "react";
import Image from "next/image";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SunnyIcon from '@mui/icons-material/Sunny';
import MoonIcon from '@mui/icons-material/DarkMode';
import Menu from '@mui/icons-material/MenuOpen';
import SearchInput from "@/components/SearchInput";
import Sidebar from "@/components/Sidebar";
import { useTheme } from "next-themes";

const Panel = () => {
  const [state, setState] = useState(true);
  const { theme, setTheme } = useTheme();

  return <>
    <div className="bg-[var(--lighter)] dark:bg-[var(--darker)] flex justify-center items-center fixed top-0 w-full gap-5 pr-4">
      <button className="hover:bg-[var(--light)] dark:hover:bg-[var(--dark)] h-10 flex w-80 justify-center items-center text-3xl cursor-pointer" onClick={() => setState(!state)}>
        <Menu fontSize="inherit" />
      </button>
      <div className="flex justify-center items-center">
        <Image src="/icon.png" alt="ArtEngine" width={30} height={30} />
      </div>
      <div className="flex-1"/>
      <SearchInput />
      <div className="border-[var(--light-accent)] dark:border-[var(--dark-accent)] flex gap-2 border-x-1 px-4 h-[22px]">
        <a
          href="https://gitlab.com/radziuDev"
          target="_blank"
          className="text-[#000000] hover:text-[#00000090] text-[20px] flex items-center justify-center cursor-pointer duration-300">
          <GitHubIcon fontSize="inherit" />
        </a>
        <a
          href="https://www.linkedin.com/in/rmazurczak/"
          target="_blank"
          className="text-[#0077B5] hover:text-[#0067A5] text-[25px] flex items-center justify-center cursor-pointer duration-300"
        >
          <LinkedInIcon fontSize="inherit" />
        </a>
      </div>
      <button
        className="hover:text-[var(--light-accent)] dark:hover:text-[var(--dark-accent)] text-amber-400 text-[22px] h-[20px] flex items-center justify-center  cursor-pointer duration-300"
        onClick={() => theme == "dark"? setTheme('light'): setTheme("dark")
      }>
        <span className="hidden dark:block"><SunnyIcon fontSize="inherit" /></span>
        <span className="block dark:hidden"><MoonIcon fontSize="inherit" /></span>
      </button>
    </div>
    <Sidebar state={state} />
  </>;
};

export default Panel;
