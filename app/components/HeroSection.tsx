"use client";

import { MeshDistortMaterial, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const HeroSection = () => {
  return (
    <section className="relative z-10 flex flex-col md:flex-row gap-12 items-center max-w-7xl mx-auto px-6 pt-28 md:pt-36">
      {/* Left Content */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        className="space-y-4 md:space-y-6 text-center md:text-left"
      >
        <p className="uppercase text-xs tracking-widest opacity-70">
          Available for work
        </p>

        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-snug">
          Hi, I’m <span className="text-blue-500">Md Rasel</span> 👋
        </h2>

        <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-5xl font-extrabold leading-snug">
          Frontend Engineer crafting modern web experiences
        </h4>

        <p className="opacity-80 max-w-prose mx-auto md:mx-0">
          Passionate about building fast, responsive, and visually stunning
          applications that merge creativity with performance.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 pt-5 justify-center md:justify-start">
          <Link
            href="#projects"
            className="px-5 py-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors"
          >
            View Projects
          </Link>
          <Link
            href="#contact"
            className="px-5 py-2 rounded-xl border border-gray-300 hover:bg-gray-800 transition-colors"
          >
            Contact Me
          </Link>
        </div>
      </motion.div>

      {/* Right 3D & Avatar */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        animate="show"
        transition={{ delay: 0.15, duration: 0.8 }}
        className="relative w-full h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center justify-center"
      >
        <Canvas className="w-full h-full">
          <ambientLight intensity={0.7} />
          <directionalLight position={[5, 5, 5]} intensity={1} />
          <mesh scale={2.5}>
            <icosahedronGeometry args={[1, 1]} />
            <MeshDistortMaterial
              color="#4f46e5"
              distort={0.4}
              speed={2.5}
              roughness={0.3}
              metalness={0.2}
            />
          </mesh>
          <OrbitControls enableZoom={false} enableRotate={false} />
        </Canvas>

        {/* Avatar Image */}
        <div className="absolute z-10 flex items-center justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[420px] lg:h-[420px]">
            <div className="absolute inset-0 blur-3xl bg-blue-500/70 rounded-full"></div>
            <Image
              src="/my-photo.png"
              alt="Avatar"
              fill
              className="relative z-10 rounded-full shadow-[0_0_50px_rgba(99,102,241,0.7)] object-cover"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
