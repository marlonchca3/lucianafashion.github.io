"use client";
import { useLenis } from "@studio-freight/react-lenis";
import { motion } from "framer-motion";
import Link from "next/link";

function Bottom() {
  const lenis = useLenis();

  return (
    <motion.div
      className="mx-auto w-full max-w-6xl px-2"
      initial={{ y: "-400px" }}
      whileInView={{ y: 0 }}
      viewport={{ once: false }}
      transition={{ duration: 1.5 }}
    >
      <ul
        className="mt-10 flex list-none flex-wrap items-center justify-center gap-x-1 gap-y-2 border-b-2 border-t-2 md:justify-between"
      >
        <li
          className="cursor-pointer px-3 py-4 text-sm uppercase transition-all hover:scale-110 sm:px-5 sm:text-base lg:px-8 lg:text-lg"
          onClick={() =>
            lenis.scrollTo("#home", {
              duration: 2,
              easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
              smooth: true,
            })
          }
        >
          inicio
        </li>
        <li
          className="cursor-pointer px-3 py-4 text-sm uppercase transition-all hover:scale-110 sm:px-5 sm:text-base lg:px-8 lg:text-lg"
          onClick={() =>
            lenis.scrollTo("#home", {
              duration: 2,
              easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
              smooth: true,
            })
          }
        >
          nosotros
        </li>
        <li
          className="cursor-pointer px-3 py-4 text-sm uppercase transition-all hover:scale-110 sm:px-5 sm:text-base lg:px-8 lg:text-lg"
          onClick={() =>
            lenis.scrollTo("#about", {
              duration: 2,
              easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
              smooth: true,
            })
          }
        >
          colección
        </li>
        <li
          className="cursor-pointer px-3 py-4 text-sm uppercase transition-all hover:scale-110 sm:px-5 sm:text-base lg:px-8 lg:text-lg"
          onClick={() =>
            lenis.scrollTo("#shop", {
              duration: 2,
              easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
              smooth: true,
            })
          }
        >
          novedades
        </li>
        <li
          className="cursor-pointer px-3 py-4 text-sm uppercase transition-all hover:scale-110 sm:px-5 sm:text-base lg:px-8 lg:text-lg"
          onClick={() =>
            lenis.scrollTo("#kids", {
              duration: 2,
              easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
              smooth: true,
            })
          }
        >
          infantil
        </li>
      </ul>
      <div
        className="my-8 flex w-full flex-col items-center gap-3 text-center text-sm sm:text-base md:flex-row md:justify-between md:text-left"
      >
        <span className="w-full md:w-auto">&copy; {new Date().getFullYear()}. Todos los derechos reservados.</span>
        <span className="w-full md:w-auto">
          Hecho con &hearts; por{" "}
          <Link
            href={"https://talhasiddique.com"}
            target="_blank"
            className="underline decoration-solid"
          >
            Talha Siddique
          </Link>
        </span>
      </div>
      <p className="px-2 text-center text-sm sm:text-base">
        Galería Mesa Redonda, puesto B123 - Las Malvinas
      </p>
    </motion.div>
  );
}

export default Bottom;
