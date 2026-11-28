"use client";
import React from "react";
import { europaGrotesk, kaushanScript } from "../CoverVideo";
import { motion } from "framer-motion";

function Banner() {
  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 lg:w-[80vw]"
    >
      <div className="flex min-h-screen w-full flex-col items-center justify-evenly">
        <h1
          className="w-full text-center text-xl uppercase leading-tight text-text sm:text-3xl md:text-4xl lg:text-7xl lg:leading-none"
          style={{
            fontFamily: europaGrotesk.style.fontFamily,
          }}
        >
          <motion.span
            className="mx-auto block w-fit max-w-full break-words bg-primary px-3 py-4 sm:px-4 md:py-8"
            initial={{ x: "90%" }}
            whileInView={{ x: "0%" }}
            transition={{ delay: 0.5 }}
          >
            Viste como siempre soñaste—
          </motion.span>
        </h1>
        <h1
          className="w-full text-center text-xl uppercase leading-tight text-text sm:text-3xl md:text-4xl lg:text-7xl lg:leading-none"
          style={{
            fontFamily: europaGrotesk.style.fontFamily,
          }}
        >
          <motion.span
            className="mx-auto block w-fit max-w-full break-words bg-primary px-3 py-4 sm:px-4 md:py-8"
            initial={{ x: "-100%" }}
            whileInView={{ x: "0%" }}
            transition={{ delay: 0.6 }}
          >
            LUCIANA FASHION,
          </motion.span>
        </h1>
        <h1
          className="w-full text-center text-xl uppercase leading-tight text-text sm:text-3xl md:text-4xl lg:text-7xl lg:leading-none"
          style={{
            fontFamily: europaGrotesk.style.fontFamily,
          }}
        >
          <motion.span
            className="mx-auto block w-fit max-w-full break-words bg-primary px-3 py-4 sm:px-4 md:py-8"
            initial={{ x: "100%"
            }}
            whileInView={{ x: "0%" }}
            transition={{ delay: 0.7 }}
          >
            donde tu estilo es
          </motion.span>
        </h1>
        <h1
          className="w-full text-center text-xl uppercase leading-tight text-text sm:text-3xl md:text-4xl lg:text-7xl lg:leading-none"
          style={{
            fontFamily: europaGrotesk.style.fontFamily,
          }}
        >
          <motion.span
            className="mx-auto block w-fit max-w-full break-words bg-primary px-3 py-4 sm:px-4 md:py-8"
            initial={{ y: "-100%" }}
            whileInView={{ y: "0%" }}
            transition={{ delay: 0.8 }}
          >
            la firma de tu propia obra maestra
          </motion.span>
        </h1>
        {/* <h1
          className="text-7xl text-text whitespace-nowrap uppercase leading-none"
          style={{
            fontFamily: kaushanScript.style.fontFamily,
          }}
        >
          <motion.span
            className="block bg-body px-4 py-8"
            initial={{ x: 300 }}
            whileInView={{ x: -300 }}
            transition={{ delay: 0.9, ease: "easeIn" }}
          >
            with a Little Black Dress.
          </motion.span>
        </h1> */}
      </div>
    </div>
  );
}

export default Banner;
