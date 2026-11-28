"use client";
import img1 from "@/public/Images/1.webp";
import img2 from "@/public/Images/2.webp";
import img3 from "@/public/Images/3.webp";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

function useParallax(value, distance) {
  return useTransform(value, [0, 1], [-distance, distance]);
}

function Images() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref });
  const y = useParallax(scrollYProgress, -300);

  return (
    <div className="relative mx-auto mt-8 grid w-full max-w-lg grid-cols-2 items-start gap-4 px-6 lg:absolute lg:right-0 lg:top-0 lg:mt-0 lg:block lg:w-1/2 lg:max-w-none lg:px-0">
      <Image
        src={img1}
        width={img1.width}
        height={img1.height}
        className="col-span-2 h-auto w-full lg:col-span-1"
        alt="Sobre nosotros"
      />
      <motion.img
        style={{ y }}
        src={img2.src}
        className="absolute hidden h-auto lg:right-[95%] lg:bottom-[30%] lg:block lg:w-[40%]"
        alt="Detalle de moda"
      />
      <Image
        src={img3}
        width={img3.width}
        height={img3.height}
        className="col-span-2 h-auto w-full lg:absolute lg:bottom-[30%] lg:left-[80%] lg:col-span-1 lg:w-[40%]"
        alt="Prendas de la colección"
      />
    </div>
  );
}

export default Images;
