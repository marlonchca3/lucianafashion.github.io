"use client";
import { motion } from "framer-motion";
import { europaGrotesk, kaushanScript } from "./CoverVideo";
import { sirinStencil } from "@/app/layout";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { delayChildren: 2, staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
  },
};

function Title() {
  return (
    <>
      <motion.div
        className="flex items-center flex-col text-primary"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="flex flex-col items-center md:flex-row">
          {["LUCIANA", "FASHION"].map((word) => (
            <span className="flex" key={word}>
              {Array.from(word).map((letter, index) => (
                <motion.h1
                  key={`${word}-${index}`}
                  style={{ fontFamily: europaGrotesk.style.fontFamily }}
                  variants={itemVariants}
                  className="text-6xl drop-shadow-sm sm:text-7xl md:text-9xl"
                >
                  {letter}
                </motion.h1>
              ))}
            </span>
          ))}
        </div>

        <motion.h2
          variants={itemVariants}
          style={{
            fontFamily: europaGrotesk.style.fontFamily,
            fontWeight: 300,
          }}
          className="text-lg capitalize text-body"
        >
          Inspira. Crea. Cree.
        </motion.h2>
      </motion.div>
    </>
  );
}

export default Title;
