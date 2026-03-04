import React, { useRef, useEffect } from "react";
import Image from "next/image";
import { Brand } from "@/types/brand";
import { motion } from "framer-motion";

const SingleBrand = ({ brand }: { brand: Brand }) => {
  const { image, href, name, imageLight, id } = brand;

  return (
    <>
      <motion.a
  href={href}
  className="relative flex items-center justify-center h-12 w-[120px]"
>
  <Image
    src={image}
    alt={name}
    fill
    className="object-contain opacity-95 transition-all duration-300 hover:opacity-100 dark:hidden"
  />

  <Image
    src={imageLight}
    alt={name}
    fill
    className="object-contain hidden opacity-95 transition-all duration-300 hover:opacity-100 dark:block"
  />
</motion.a>
    </>
  );
};

export default SingleBrand;
