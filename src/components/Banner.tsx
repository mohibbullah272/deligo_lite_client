"use client";
import { motion } from "motion/react";
import React from "react";
import { ImagesSlider } from "./ui/images-slider";
import Link from "next/link";


export function Banner() {
  const images = [
    "https://i.pinimg.com/1200x/4c/2f/78/4c2f7867bfe729bf6a6783e57ada6096.jpg",
    "https://i.pinimg.com/736x/90/b8/e2/90b8e2092a439e79a8644dfcf56089ca.jpg",
    "https://i.pinimg.com/1200x/f9/81/3f/f9813f284b90b2bfd7cd4c6425582350.jpg",
    "https://i.pinimg.com/736x/a0/f2/59/a0f2598b9957524dafddf17061cde088.jpg",
    "https://i.pinimg.com/1200x/1c/ba/2c/1cba2c21c7c2eed9a9dc226c3a5f7f4a.jpg"
  ];
  return (
    <ImagesSlider className="h-[40rem]" images={images}>
      <motion.div
        initial={{
          opacity: 0,
          y: -80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="z-50 flex flex-col justify-center items-center"
      >
        <motion.p className="font-bold text-xl md:text-6xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400 py-4">
        Delicious Food &  Reliable  <br /> Rides, All in One App
        </motion.p>
 <Link href={"/signup"}>
 <button className="px-4 py-2 backdrop-blur-sm bg-primary text-white mx-auto text-center rounded-full relative mt-4">
          <span>Join now →</span>
        </button></Link>
      </motion.div>
    </ImagesSlider>
  );
}
