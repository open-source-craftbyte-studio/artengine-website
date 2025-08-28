"use client";

import React, { useState } from "react";
import Image from "next/image";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import SunnyIcon from '@mui/icons-material/Sunny';
import Menu from '@mui/icons-material/Menu';
import SearchInput from "@/components/SearchInput";
import Sidebar from "@/components/Sidebar";

const Panel = () => {
  const [state, setState] = useState(true);

  const toggleSideBar = () => {
    setState(!state)
  }

  return <>
    <div className="flex bg-[#111] justify-center items-center fixed top-0 w-full gap-5 pr-4">
      <button className="h-10 flex w-80 justify-center items-center text-3xl cursor-pointer hover:bg-[#171717]" onClick={() => toggleSideBar()}>
        <Menu fontSize="inherit" />
      </button>
      <div className="flex justify-center items-center">
        <Image src="/icon.png" alt="ArtEngine" width={30} height={30} />
      </div>
      <div className="flex-1"/>
      <SearchInput />
      <div className="flex gap-2 border-x-1 border-[#555] px-4 h-[22px]">
        <button className="text-[20px] flex items-center justify-center">
          <GitHubIcon fontSize="inherit" />
        </button>
        <button className="text-[25px] flex items-center justify-center">
          <LinkedInIcon fontSize="inherit" />
        </button>
      </div>
      <button className="text-[22px] h-[20px] flex items-center justify-center">
        <SunnyIcon fontSize="inherit" />
      </button>
    </div>
    <Sidebar state={state} />
  </>;
};

export default Panel;
