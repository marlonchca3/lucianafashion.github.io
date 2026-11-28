"use client";

import { europaGrotesk } from "../CoverVideo";

function Title() {
  return (
    <div className="w-full">
      <h1
        className="relative z-20 w-full px-4 text-center text-4xl font-semibold text-body sm:text-5xl lg:absolute lg:-left-[10%] lg:top-4 lg:w-auto lg:px-0 lg:text-left lg:text-8xl"
        style={{ fontFamily: europaGrotesk.style.fontFamily }}
      >
        Novedades
      </h1>
    </div>
  );
}

export default Title;
