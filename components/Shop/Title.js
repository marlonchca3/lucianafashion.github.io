"use client";

import { europaGrotesk } from "../CoverVideo";

function Title() {
  return (
    <div className="w-full bg-grey lg:w-auto lg:bg-transparent">
      <h1
        className="relative z-20 px-4 py-8 text-center text-4xl font-semibold text-primary sm:text-5xl lg:absolute lg:left-[5%] lg:top-4 lg:px-0 lg:py-0 lg:text-left lg:text-8xl lg:text-text lg:drop-shadow-md"
        style={{ fontFamily: europaGrotesk.style.fontFamily }}
      >
        Nueva colección
      </h1>
    </div>
  );
}

export default Title;
