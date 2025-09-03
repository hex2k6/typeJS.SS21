import React from "react";

export default function PositionExample() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      {/* Parent container */}
      <div className="w-[360px] h-[220px] rounded-lg bg-[#e6f8ff] p-4 shadow-sm">
        {/* Relative parent */}
        <div className="relative w-full h-full rounded-md bg-[#d7f0ff] p-6">
          <h3 className="text-blue-700 font-semibold">Relative parent</h3>

          {/* Absolute child */}
          <button
            className="absolute bottom-4 left-4 px-4 py-2 rounded-lg font-semibold
                       bg-[#0ea5e9] text-white shadow-lg
                       transition transform hover:-translate-y-1"
          >
            Absolute child
          </button>
        </div>
      </div>
    </div>
  );
}
