import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => {
  return (
    <div class="bg-black text-white h-screen flex items-center justify-center">
      <div class="text-center flex justify-center items-center gap-[50px]">
        <span>ERROR</span>
        <div class="relative inline-block">
          <svg
            class="absolute top-0 left-0 w-full h-full"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle
              cx="100"
              cy="100"
              r="95"
              stroke="white"
              stroke-width="5"
              fill="none"
            />
          </svg>

          <div class="relative text-[100px] font-bold tracking-widest leading-none">
            <span class="inline-block transform -rotate-12">4</span>
            <span class="inline-block text-sm align-super mx-1">NOT</span>
            <span class="inline-block transform rotate-12">4</span>
          </div>
        </div>
        <span>FOUND</span>
      </div>
    </div>
  );
};

export default Unauthorized;
