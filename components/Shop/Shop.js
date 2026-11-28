"use client";
import gsap from "gsap";
import Title from "./Title";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import Product from "./Product";
import img1 from "@/public/Images/1.webp";
import img2 from "@/public/Images/2.webp";
import img3 from "@/public/Images/3.webp";
import img4 from "@/public/Images/4.webp";
import img5 from "@/public/Images/5.webp";
import img6 from "@/public/Images/6.webp";
import img7 from "@/public/Images/7.webp";
import img8 from "@/public/Images/8.webp";
import img9 from "@/public/Images/9.webp";
import img10 from "@/public/Images/10.webp";


function Shop() {
  gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);
  const horizontalRef = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px)", () => {
      const pin = gsap.fromTo(
        ref.current,
        { translateX: 0 },
        {
          translateX: "-300vw",
          ease: "none",
          duration: 1,
          scrollTrigger: {
            trigger: horizontalRef.current,
            start: "top top",
            end: "2000 top",
            scrub: 1,
            pin: true,
          },
        }
      );
      return () => pin.kill();
    });
    return () => {
      media.revert();
    };
  }, []);



  return (
    <section
      className="relative flex w-full flex-col items-stretch overflow-hidden lg:min-h-screen lg:flex-row lg:items-start"
      ref={horizontalRef}
      id="shop"
    >
      <Title />
      <div className="relative z-10 flex w-full items-center justify-center bg-body px-6 py-8 text-text lg:fixed lg:left-0 lg:top-0 lg:min-h-screen lg:w-[35%] lg:px-0 lg:py-0">
        <p className="w-full max-w-xl text-base font-light sm:text-lg lg:w-[80%]">
          Descubre nuestra colección y encuentra diseños actuales con detalles
          únicos. Desde prendas para todos los días hasta opciones para ocasiones
          especiales, cada pieza aporta personalidad y estilo a tu guardarropa.
        </p>
      </div>
      <div
        ref={ref}
        className="relative z-10 grid w-full grid-cols-2 gap-x-4 gap-y-8 bg-grey px-4 py-8 font-semibold sm:gap-x-6 lg:left-[35%] lg:top-0 lg:flex lg:min-h-screen lg:w-[400vw] lg:items-center lg:justify-start lg:pl-[30%] lg:pr-0"
      >
        <Product title={"Básicos para hombre"} img={img1} />
        <Product title={"Blusas"} img={img2} />
        <Product title={"Sudaderas"} img={img3} />
        <Product title={"Ropa étnica"} img={img4} />
        <Product title={"Sacos"} img={img5} />
        <Product title={"Trajes"} img={img6} />
        <Product title={"Accesorios vintage"} img={img7} />
        <Product title={"Joyería"} img={img8} />
        <Product title={"Relojes"} img={img9} />
        <Product title={"Edición especial"} img={img10} />

      </div>
    </section>
  );
}

export default Shop;
