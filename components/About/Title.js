"use client";

import { motion } from "framer-motion";
import { europaGrotesk } from "../CoverVideo";

function Title() {
  return (
    <div className="w-full px-6">
      <motion.h1
        className="relative top-4 z-10 text-center text-4xl font-semibold leading-tight text-primary sm:text-5xl lg:left-[5%] lg:text-left lg:text-8xl xl:text-9xl"
        style={{ fontFamily: europaGrotesk.style.fontFamily }}
      >
        Sobre nosotros
      </motion.h1>
    </div>
  );
}

export default Title;
