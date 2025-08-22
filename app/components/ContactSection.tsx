"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { motion, Variants } from "framer-motion";
import { useRef } from "react";
import * as THREE from "three";
import { FaWhatsapp, FaEnvelope, FaPhone } from "react-icons/fa";

const contactInfo = [
  {
    icon: <FaWhatsapp />,
    label: "WhatsApp",
    value: "+88019 3258 7313",
    href: "https://wa.me/8801932587313",
    bg: "bg-green-500/20",
    hover: "hover:bg-green-500/30",
  },
  {
    icon: <FaEnvelope />,
    label: "Email",
    value: "mdrasel.rkh@gmail.com",
    href: "mailto:mdrasel.rkh@gmail.com",
    bg: "bg-blue-500/20",
    hover: "hover:bg-blue-500/30",
  },
  {
    icon: <FaPhone />,
    label: "Phone",
    value: "+88019 3258 7313",
    href: "tel:+8801932587313",
    bg: "bg-purple-500/20",
    hover: "hover:bg-purple-500/30",
  },
];

const containerVariant: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2, // stagger animation between children
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

// Rotating and Twinkling Stars
function AnimatedStars() {
  const starsRef = useRef<THREE.Points>(null);

  useFrame(({ clock }) => {
    if (starsRef.current) {
      starsRef.current.rotation.y += 0.0008;
      starsRef.current.rotation.x = Math.sin(clock.getElapsedTime() / 5) * 0.02;

      const scale = 1 + Math.sin(clock.getElapsedTime() * 3) * 0.02;
      starsRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Stars
      ref={starsRef}
      radius={50}
      depth={50}
      count={700}
      factor={4}
      saturation={0.6}
      fade
      speed={1}
    />
  );
}

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative w-full h-auto flex flex-col justify-between overflow-hidden"
    >
      {/* Background stars */}
      <div className="absolute inset-0 -z-10">
        <Canvas>
          <ambientLight intensity={0.5} />
          <AnimatedStars />
        </Canvas>

        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="relative z-10 max-w-7xl mx-auto px-6 py-24 flex flex-col items-center text-center gap-12"
      >
        {/* Title */}
        <motion.h2
          variants={fadeUp}
          className="text-4xl md:text-6xl font-extrabold text-white"
        >
          Get in Touch
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          variants={fadeUp}
          className="text-gray-300 max-w-2xl"
        >
          I’m available on WhatsApp, Email, or Phone. Feel free to reach out for
          collaborations, projects, or just to say hi!
        </motion.p>

        {/* Contact Cards */}
        <motion.div
          variants={containerVariant}
          className="grid md:grid-cols-3 gap-6 w-full"
        >
          {contactInfo.map((contact, idx) => (
            <motion.a
              key={idx}
              variants={fadeUp}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex flex-col items-center justify-center p-8 rounded-2xl backdrop-blur-sm border border-white/10 ${contact.bg} ${contact.hover} transition-all hover:scale-105 cursor-pointer`}
            >
              <div className="text-4xl mb-4 text-white">{contact.icon}</div>
              <h3 className="text-white font-semibold text-lg mb-1">
                {contact.label}
              </h3>
              <p className="text-gray-200">{contact.value}</p>
            </motion.a>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
