"use client";

import { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";

const Page = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  return <main className={`max-w-screen-xl m-auto px-4 mt-10 w-full`}>
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pathname}
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  </main>;
}

export default Page;
