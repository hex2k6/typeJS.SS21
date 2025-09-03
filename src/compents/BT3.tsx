import React from "react";

const Circles: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen gap-2">
      <div className="w-[200px] h-[200px] rounded-full bg-[#3b82f6]"></div>
      <div className="w-[200px] h-[200px] rounded-full bg-[#ef4444]"></div>
      <div className="w-[200px] h-[200px] rounded-full bg-[#22c55e]"></div>
    </div>
  );
};

export default Circles;
