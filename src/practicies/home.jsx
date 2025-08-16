import { ArrowRightCircle, Video } from "lucide-react";
import React from "react";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <div className="mx-auto flex h-screen max-w-7xl flex-col items-center justify-center">
      <motion.h1
        initial={{
          y: 20,
          opacity: 0,
          filter: "blur(10px)",
        }}
        animate={{
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
        }}
        className="text-center text-5xl font-bold tracking-tighter"
      >
        Leaf AI detects any tree type <br /> using their leaf image
      </motion.h1>
      <motion.p
        initial={{
          y: 20,
          opacity: 0,
          filter: "blur(10px)",
        }}
        animate={{
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
          delay: 0.2,
        }}
        className="mt-6 w-md text-center text-sm text-neutral-400"
      >
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sapiente optio
        placeat quam nobis corporis harum laborum quaerat magni corrupti maxime.
      </motion.p>
      <motion.div
        initial={{
          y: 20,
          opacity: 0,
          filter: "blur(10px)",
        }}
        animate={{
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
        }}
        transition={{
          duration: 0.5,
          ease: "easeInOut",
          delay: 0.4,
          
        }}
        className="mt-12 flex items-center gap-8"
      >
        <button className="flex items-center gap-2 rounded-full bg-neutral-100 px-8 py-4 text-sm text-neutral-900">
          Get Started
          <ArrowRightCircle />
        </button>
        <button className="flex gap-2 bg-transparent text-sm text-neutral-300">
          Watch demo
          <Video className="text-neutral-300 opacity-70" />
        </button>
      </motion.div>
    </div>
  );
};

export default HeroSection;
