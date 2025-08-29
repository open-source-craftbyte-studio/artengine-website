import { ReactNode } from "react";

const ContentBlock = ({ children }: { children: ReactNode }) => {
  return <div className="p-2 py-4 text-lg w-[90%]">
    { children }
  </div>;
};
export default ContentBlock;
