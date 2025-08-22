"use client";

import React from "react";
import { motion } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Image from "next/image";

// TypeScript types
interface Tech {
  id: number;
  src: string;
  title: string;
  style: string;
}

const Skills: React.FC = () => {
  const techs: Tech[] = [
    { id: 1, src: "/html.png", title: "HTML", style: "shadow-orange-500" },
    { id: 2, src: "/css.png", title: "CSS", style: "shadow-blue-500" },
    { id: 3, src: "/js.png", title: "JavaScript", style: "shadow-yellow-500" },
    { id: 4, src: "/react.png", title: "React", style: "shadow-blue-600" },
    {
      id: 6,
      src: "/tailwindcss.png",
      title: "TailWind CSS",
      style: "shadow-sky-300",
    },
    { id: 7, src: "/python.png", title: "Python", style: "shadow-yellow-300" },
    { id: 10, src: "/mysql.png", title: "MySQL", style: "shadow-sky-800" },
    { id: 11, src: "/figma.png", title: "Figma", style: "shadow-orange-600" },
    { id: 12, src: "/git.png", title: "Git", style: "shadow-orange-400" },
    { id: 13, src: "/next-js.png", title: "Next Js", style: "shadow-gray-600" },
    {
      id: 14,
      src: "/postgre.png",
      title: "PostgreSQL",
      style: "shadow-sky-900",
    },
    { id: 15, src: "/prism.png", title: "Prisma", style: "shadow-gray-600" },
    {
      id: 16,
      src: "/shadcn.png",
      title: "ShadCN UI",
      style: "shadow-gray-200",
    },
  ];

  const mltechs: Tech[] = [
    {
      id: 1,
      src: "/ml.png",
      title: "Machine Learning",
      style: "shadow-violet-600",
    },
    { id: 2, src: "/nlp.png", title: "NLP", style: "shadow-blue-600" },
    {
      id: 3,
      src: "/cv.png",
      title: "Computer Vision",
      style: "shadow-blue-900",
    },
  ];

  return (
    <div
      id="skills"
      className="w-full py-20 px-6 max-w-7xl mx-auto rounded relative overflow-hidden"
    >
      {/* Diagonal center gradient from top-right to bottom-left */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.3)_0%,transparent_60%)]"></div>
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-transparent via-indigo-950/10 to-transparent"></div>

      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16 text-gray-400 relative z-10"
      >
        <p className=" tracking-wider text-sm">To explore</p>
        <h2 className="text-3xl md:text-4xl font-bold text-white">
          Technical Expertise
        </h2>
      </motion.div>

      {/* Frontend Skills */}
      <section className="mb-20 relative z-10">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left text-2xl font-semibold text-gray-300 border-b-2 border-purple-400 pb-2 mb-8"
        >
          Web Expertise
        </motion.h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8">
          {techs.map((tech) => (
            <Tilt
              key={tech.id}
              glareEnable
              glareMaxOpacity={0.2}
              scale={1.05}
              className={`relative p-6 rounded-2xl shadow-lg hover:scale-105 duration-500 bg-gray-900/40 backdrop-blur-md ${tech.style}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: tech.id * 0.05 }}
                className="flex flex-col justify-center items-center relative z-10"
              >
                <Image
                  src={tech.src}
                  alt={tech.title}
                  width={80}
                  height={80}
                  className="w-20 h-20 mx-auto"
                />
                <p className="mt-4 text-white font-medium">{tech.title}</p>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </section>

      {/* AI Skills */}
      <section className="relative z-10">
        <motion.h3
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-left text-2xl font-semibold text-gray-300 border-b-2 border-purple-400 pb-2 mb-8"
        >
          AI Expertise
        </motion.h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">
          {mltechs.map((tech) => (
            <Tilt
              key={tech.id}
              glareEnable
              glareMaxOpacity={0.2}
              scale={1.05}
              className={`relative p-6 rounded-2xl shadow-lg hover:scale-105 duration-500 bg-gray-900/40 backdrop-blur-md ${tech.style}`}
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: tech.id * 0.05 }}
                className="flex flex-col justify-center items-center relative z-10"
              >
                <Image
                  src={tech.src}
                  alt={tech.title}
                  width={80}
                  height={80}
                  className="w-20 h-20 mx-auto"
                />
                <p className="mt-4 text-white font-medium">{tech.title}</p>
              </motion.div>
            </Tilt>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skills;
