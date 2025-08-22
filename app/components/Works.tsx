"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../utils/constants";
import { fadeIn } from "../utils/motion";
import Image from "next/image";
import Link from "next/link";

interface Project {
  name: string;
  description: string;
  tags: { name: string; color: string }[];
  image: string;
  live_link?: string;
  github?: string;
}

interface ProjectCardProps extends Project {
  index: number;
}

const TAG_COLOR_MAP: Record<string, string> = {
  "blue-text-gradient": "text-blue-400",
  "pink-text-gradient": "text-pink-400",
  "green-text-gradient": "text-emerald-400",
  "yellow-text-gradient": "text-yellow-400",
  "purple-text-gradient": "text-violet-400",
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  index,
  name,
  description,
  tags,
  image,
  live_link,
  github,
}) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.3, 0.75)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="relative bg-gray-900 p-5 rounded-2xl sm:w-[360px] w-full shadow-lg hover:shadow-green-500/20 transition-shadow duration-300 group cursor-pointer"
    >
      {github && (
        <button
          onClick={() => window.open(github, "_blank")}
          className="absolute top-6 right-8 z-20 bg-gray-200 border cursor-pointer p-[1px] w-10 h-10 rounded-full flex justify-center items-center shadow-md"
        >
          <Image
            src="/github-sign.png"
            alt="github"
            width={20}
            height={20}
            className="object-contain w-full h-full rounded-full"
          />
        </button>
      )}

      <div className="relative w-full h-[230px] overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={name}
          width={500}
          height={500}
          className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="mt-5">
        {live_link ? (
          <Link
            href={live_link}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <h3 className="text-white font-bold text-[22px] group-hover:underline underline-offset-4 transition-all">
              {name}
            </h3>
          </Link>
        ) : (
          <h3 className="text-white font-bold text-[22px]">{name}</h3>
        )}
        <p className="mt-2 text-gray-400 text-[14px] line-clamp-3">{description}</p>
      </div>

      <div className="mt-4 flex flex-wrap gap-1">
        {tags.map((tag, i) => (
          <span
            key={`${name}-${tag.name}-${i}`}
            className={`text-[13px] font-medium px-1 py-1 rounded-lg ${
              TAG_COLOR_MAP[tag.color] ??
              "text-slate-300 bg-slate-700/30 ring-1 ring-white/5"
            }`}
          >
            #{tag.name}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

const Projects: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 3);

  return (
    <div id="projects" className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeIn("up", "tween", 0.1, 1)}
      >
        <p className="text-green-400 uppercase tracking-wider ml-4">My Works</p>
        <h2 className="text-4xl font-bold text-white">Projects.</h2>
      </motion.div>

      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeIn("up", "tween", 0.2, 1)}
        className="w-full flex mt-3"
      >
        <p className="text-gray-400 text-[17px] max-w-3xl leading-[30px]">
          Following projects showcase my skills and experience through
          real-world examples. Each project is briefly described with links to
          live demos and GitHub repositories. It reflects my ability to solve
          complex problems, work with different technologies, and manage
          projects effectively.
        </p>
      </motion.div>

      <div className="mt-20 flex flex-wrap gap-7">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={`project-${index}`} index={index} {...project} />
        ))}
      </div>

      {!showAll && (
        <div className="mt-8 flex justify-start">
          <button
            onClick={() => setShowAll(true)}
            className="text-green-400 font-bold px-4 py-2 cursor-pointer hover:text-white transition-colors"
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
};

export default Projects;
