"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "contact"];

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActive(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">Adarsh.dev</h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 font-medium">
          <li>
            <a
              href="#home"
              className={`hover:text-blue-600 transition ${
                active === "home" ? "text-blue-600" : "text-gray-700"
              }`}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className={`hover:text-blue-600 transition ${
                active === "about" ? "text-blue-600" : "text-gray-700"
              }`}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className={`hover:text-blue-600 transition ${
                active === "projects" ? "text-blue-600" : "text-gray-700"
              }`}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className={`hover:text-blue-600 transition ${
                active === "contact" ? "text-blue-600" : "text-black-700"
              }`}
            >
              Contact
            </a>
          </li>
        </ul>

        {/* Hamburger Button */}
        <div
          className="md:hidden cursor-pointer text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white shadow-md"
        >
          <ul className="flex flex-col items-center py-4 space-y-4">
            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>
            <a href="#about" onClick={() => setMenuOpen(false)}>
              About
            </a>
            <a href="#projects" onClick={() => setMenuOpen(false)}>
              Projects
            </a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>
              Contact
            </a>
          </ul>
        </motion.div>
      )}
    </nav>
  );
}
