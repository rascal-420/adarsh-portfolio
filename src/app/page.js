"use client";

import Navbar from "./Navbar";
import { motion } from "framer-motion";
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      <h1 className="bg-red-300 text-dark text-4xl p-4">
        Hello , This is Just a Tailwind Testing...
      </h1>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-10">
          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold text-gray-800 mb-4">
              Hi, I'm Adarsh 👋
            </h1>

            <h2 className="text-2xl text-gray-600 mb-6">Frontend Developer</h2>

            <p className="text-yellow-800 mb-6">
              I build modern, responsive, and beautiful websites using Next.js
              and Tailwind CSS.
            </p>

            <button className="bg-blue-600 text-black px-6 py-3 rounded-lg hover:bg-gray-700 transition">
              View Projects
            </button>
          </motion.div>

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/1055/1055687.png"
              className="w-96 mx-auto"
            />
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white scroll-mt-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="max-w-7xl mx-auto px-6 text-center"
        >
          <h2 className="text-4xl font-bold mb-9">About Me</h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            I'm a passionate frontend developer who loves building modern and
            responsive web applications. I work with React, Next.js, and
            Tailwind CSS to create beautiful user interfaces.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mt-12">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-yellow-100 p-6 rounded-lg shadow"
            >
              <h3 className="text-xl font-semibold mb-6">Frontend</h3>
              <p className="text-yellow-600">React, Next.js, Tailwind CSS</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-yellow-100 p-6 rounded-lg shadow"
            >
              <h3 className="text-xl font-semibold mb-2">UI Design</h3>
              <p className="text-yellow-600">Responsive & Modern UI</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-yellow-100 p-6 rounded-lg shadow"
            >
              <h3 className="text-xl font-semibold mb-2">Performance</h3>
              <p className="text-yellow-600">Fast & Optimized Websites</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 bg-gray-50 scroll-mt-24">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-6"
        >
          <h2 className="text-4xl font-bold text-center mb-12">Projects</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Project 1 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black p-6 rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">Portfolio Website</h3>
              <p className="text-yellow-600 mb-2">
                Modern portfolio built with Next.js
              </p>
              <p className="text-yellow-600 text-sm mb-4">
                Tech: Next.js + Tailwind CSS
              </p>

              <button className="text-yellow-600 font-medium">
                View Project →
              </button>
            </motion.div>

            {/* Project 2 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black p-6 rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">Todo App</h3>
              <p className="text-yellow-600 mb-2">
                Task manager with local storage
              </p>
              <p className="text-yellow-600 text-sm mb-4">
                Tech: React + Local Storage
              </p>

              <button className="text-yellow-600 font-medium">
                View Project →
              </button>
            </motion.div>

            {/* Project 3 */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-black p-6 rounded-lg shadow-lg hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">Landing Page</h3>
              <p className="text-yellow-600 mb-2">
                Responsive business landing page
              </p>
              <p className="text-yellow-600 text-sm mb-4">
                Tech: HTML + Tailwind CSS
              </p>
              <button className="text-yellow-600 font-medium">
                View Project →
              </button>
            </motion.div>
          </div>
        </motion.div>
      </section>
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-red-50">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-6 text-center"
        >
          <h2 className="text-4xl font-bold mb-6">Contact Me</h2>

          <p className="text-gray-600 mb-8">
            Let's work together on your next project.
          </p>

          <div className="max-w-md mx-auto space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 border rounded-lg"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 border rounded-lg"
            />

            <textarea
              placeholder="Your Message"
              className="w-full p-3 border rounded-lg"
              rows="4"
            ></textarea>

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg w-full">
              Send Message
            </button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-10">
        <div className="text-center">
          <h2 className="text-xl font-semibold">Adarsh.dev</h2>

          <p className="text-gray-400 mt-2">Frontend Developer</p>

          <p className="text-gray-500 mt-4">
            © 2026 Adarsh. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
