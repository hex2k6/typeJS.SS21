import React from "react";

const SubmitButton: React.FC = () => {
  return (
    <div className="flex justify-center items-center h-screen">
      <button
        className="px-6 py-2 rounded-full text-white font-semibold 
                   bg-[#0ea5e9] hover:bg-[#0369a1] 
                   transition duration-300 ease-in-out"
      >
        Submit
      </button>
    </div>
  );
};

export default SubmitButton;
