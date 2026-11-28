'use client'
import {motion} from "framer-motion";
import Image from "next/image";



function Product({img, title=""}) {
  return (
    <motion.div
      initial={{ filter: "grayscale(100%)" }}
      whileInView={{ filter: "grayscale(0%)" }}
      transition={{ duration: 0.5 }}
      viewport={{ once: false, amount: "all" }}
      className="inline-block w-full lg:mr-24 lg:w-80"
    >
        <Image width={img.width} height={img.height} className="h-auto w-full cursor-pointer" src={img} alt={title} />
        <h1 className="cursor-pointer break-words text-center text-lg font-medium text-primary sm:text-xl lg:text-2xl">{title}</h1>
    </motion.div>
  )
}

export default Product