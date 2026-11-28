import Image from 'next/image';

function Product({ img, title = "" }) {
  return (
    <div
      className="my-4 flex min-w-0 flex-col items-center justify-center lg:my-20"
    >
      <Image
        width={img.width}
        height={img.height}
        className="z-10 h-auto w-full cursor-pointer"
        src={img}
        alt={title}
      />
      <h2 className="cursor-pointer break-words text-center text-lg font-medium text-primary sm:text-xl lg:text-2xl">
        {title}
      </h2>
    </div>
  );
}

export default Product;
