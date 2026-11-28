import Image from "next/image";
import boyImage from "@/public/Images/ropa-ninos.webp";
import girlImage from "@/public/Images/ropa-ninas.webp";
import siblingsImage from "@/public/Images/ropa-hermanos.webp";
import girlsCasualImage from "@/public/Images/ropa-casual-ninas.webp";
import boysFormalImage from "@/public/Images/ropa-elegante-ninos.webp";
import girlsDressImage from "@/public/Images/vestido-infantil.webp";
import coatImage from "@/public/Images/abrigo-infantil.webp";
import boysPlayImage from "@/public/Images/ropa-juego-ninos.webp";
import girlsFashionImage from "@/public/Images/moda-ninas.webp";

const products = [
  {
    title: "Ropa para niños",
    image: boyImage,
    alt: "Niño modelando ropa casual infantil",
  },
  {
    title: "Ropa para niñas",
    image: girlImage,
    alt: "Niña modelando un vestido infantil",
  },
  {
    title: "Moda para hermanos",
    image: siblingsImage,
    alt: "Niños con ropa casual a juego",
  },
  {
    title: "Ropa casual para niñas",
    image: girlsCasualImage,
    alt: "Niña usando camiseta y shorts",
  },
  {
    title: "Conjuntos elegantes para niños",
    image: boysFormalImage,
    alt: "Niño modelando un conjunto elegante",
  },
  {
    title: "Vestidos infantiles",
    image: girlsDressImage,
    alt: "Niña modelando ropa infantil",
  },
  {
    title: "Abrigos para niños y niñas",
    image: coatImage,
    alt: "Niña usando abrigo y gorro",
  },
  {
    title: "Ropa cómoda para jugar",
    image: boysPlayImage,
    alt: "Niño con ropa cómoda para jugar",
  },
  {
    title: "Moda para niñas",
    image: girlsFashionImage,
    alt: "Niñas con ropa casual",
  },
];

function KidsCollection() {
  return (
    <section id="kids" className="relative z-30 bg-grey px-6 py-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-5xl font-semibold text-primary md:text-7xl">
          Moda infantil
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-center text-lg text-body">
          Descubre ropa cómoda y con estilo para niños y niñas.
        </p>
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.title} className="mx-auto w-full max-w-md">
              <div className="aspect-[4/5] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.alt}
                  width={product.image.width}
                  height={product.image.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="block h-full w-full object-cover"
                />
              </div>
              <h3 className="mt-4 text-center text-2xl font-medium text-primary">
                {product.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default KidsCollection;
