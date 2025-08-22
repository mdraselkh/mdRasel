"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import Tilt from "react-parallax-tilt";
import Image from "next/image";
import { services } from "../utils/constants"; // your services data

// --- Types ---
interface Service {
  title: string;
  icon: string;
}

interface ServiceCardProps extends Service {
  index: number;
}

// Fade-in animation helper
const fadeIn = (
  direction: "up" | "down" | "left" | "right" = "up",
  type: "spring" | "tween" = "spring",
  delay = 0,
  duration = 0.75
): Variants => ({
  hidden: {
    opacity: 0,
    y: direction === "up" ? 20 : direction === "down" ? -20 : 0,
    x: direction === "left" ? 20 : direction === "right" ? -20 : 0,
  },
  show: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { type, delay, duration },
  },
});

// Modern service card
const ServiceCard: React.FC<ServiceCardProps> = ({ index, title, icon }) => (
  <Tilt
    glareEnable={true}
    glareMaxOpacity={0.3}
    glareColor="#ffffff"
    glarePosition="bottom"
    scale={1.05}
    className="xs:w-[250px] w-full"
  >
    <motion.div
      variants={fadeIn("right", "spring", index * 0.2, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="w-full bg-gradient-to-r from-violet-500 to-blue-600 p-[1px] rounded-[20px] shadow-lg hover:shadow-2xl transition-shadow duration-500 cursor-pointer hover:scale-105"
    >
      <div className="bg-tertiary rounded-[20px] py-8 px-6 min-h-[280px] flex flex-col justify-evenly items-center backdrop-blur-sm bg-opacity-30">
        <Image
          src={icon}
          alt={title}
          width={60}
          height={60}
          className="w-16 h-16 object-contain mb-4"
        />
        <h3 className="text-white text-xl font-bold text-center">{title}</h3>
      </div>
    </motion.div>
  </Tilt>
);

const AboutSection: React.FC = () => {
  return (
    <section
      id="about"
      className="max-w-7xl px-6 mx-auto py-20 flex flex-col items-start gap-8 bg-gradient-to-tr from-transparent to-black"
    >
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="text-left w-full mb-4 md:mb-8"
      >
        <p className="text-green-400 uppercase tracking-wider">Introduction</p>
        <h2 className="text-4xl font-bold text-white">Overview</h2>
      </motion.div>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="text-gray-400 text-lg max-w-4xl leading-relaxed text-left"
      >
        I&apos;m a skilled software developer with experience in TypeScript and
        JavaScript, specializing in frameworks like React, Node.js, and
        Express.js. I build scalable, efficient, and visually stunning
        applications. I collaborate closely with clients to solve real-world
        problems and bring ideas to life. Let&apos;s create something amazing
        together!
      </motion.p>

      {/* Service Cards */}
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-16 flex flex-col md:flex-row justify-center gap-8 w-full"
      >
        {services.map((service: Service, index: number) => (
          <ServiceCard key={service.title} index={index} {...service} />
        ))}
      </motion.div>
    </section>
  );
};

export default AboutSection;
