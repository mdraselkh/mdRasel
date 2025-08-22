import Link from "next/link";
import React from "react";
import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="w-full py-6 px-6 flex justify-between items-center border-t border-white/10 text-gray-400">
      <p className="text-sm md:text-base">© {new Date().getFullYear()} Md Rasel. All rights reserved.</p>

      <div className="flex gap-4 text-xl">
        <Link
          href="https://www.facebook.com/rashel.khan.399041"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105 cursor-pointer"
        >
          <FaFacebook />
        </Link>
        <Link
          href="https://github.com/mdraselkh"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105 cursor-pointer"
        >
          <FaGithub />
        </Link>
        <Link
          href="https://www.linkedin.com/in/md-raselkhan/"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105 cursor-pointer"
        >
          <FaLinkedin />
        </Link>
        <Link
          href="https://x.com/MRasel79948"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-transform hover:scale-105 cursor-pointer"
        >
          <FaTwitter />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
