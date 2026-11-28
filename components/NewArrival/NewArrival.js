"use client";
import Product from "./Product";
import Title from "./Title";
import img1 from "@/public/Images/11.webp";
import img2 from "@/public/Images/12.webp";
import img3 from "@/public/Images/13.webp";
import img4 from "@/public/Images/14.webp";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

function NewArrival() {
  gsap.registerPlugin(ScrollTrigger);
  const ref = useRef(null);
  const horizontalRef = useRef(null);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add("(min-width: 1024px)", () => {
      const pin = gsap.fromTo(
        ref.current,
        { y: 0 },
        {
          y: "-100%",
          ease: "none",
          duration: 1,
          scrollTrigger: {
            trigger: horizontalRef.current,
            start: "top top",
            end: "bottom top",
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
      className="relative flex w-full flex-col items-center overflow-hidden py-12 lg:min-h-screen lg:w-screen lg:justify-center lg:py-0"
      ref={horizontalRef}
      id="new-arrival"
    >
      <div
        className="absolute left-1/2 top-1/2 z-20 hidden h-[90vh] w-[30vw] -translate-x-1/2 -translate-y-1/2 lg:block"
        style={{
          boxShadow: "0 0 0 5vw white",
          border: "3px solid #202020",
          //   backgroundColor: "aliceblue",
        }}
      ></div>
      <Title />
      <div
        ref={ref}
        className="relative z-10 grid w-full grid-cols-2 gap-6 px-4 pt-8 lg:absolute lg:left-1/2 lg:top-0 lg:flex lg:h-auto lg:w-[25vw] lg:-translate-x-1/2 lg:translate-y-0 lg:flex-col lg:items-center lg:justify-center lg:px-0 lg:pt-0"
      >
        <Product img={img1} title="Jeans" />
        <Product img={img2} title="Vestidos" />
        <Product img={img3} title="Chaquetas" />
        <Product img={img4} title="Camisetas" />
      </div>
      <div className="hidden text-lg font-light text-primary lg:absolute lg:right-0 lg:top-0 lg:z-20 lg:block lg:w-[20%] lg:p-8">
        Descubre nuestra colección más reciente: una mezcla de diseños actuales
        y elegancia. Desde prendas esenciales hasta piezas que destacan, cada
        look está pensado para expresar tu estilo. <br />Encuentra colores y
        diseños para cada temporada, del día a la noche. <br />
        Renueva tu guardarropa con nuestra selección y luce tu personalidad.
        <br />Te damos la bienvenida a las novedades de LUCIANA FASHION.
      </div>
    </section>
  );
}

export default NewArrival;
