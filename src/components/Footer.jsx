import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaHeart,
  FaArrowUp,
} from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="relative mt-32 overflow-hidden border-t border-white/10 bg-[#050816]">

      {/* Background Glow */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[400px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-8 py-20">

        {/* Top */}

        <div className="grid lg:grid-cols-3 gap-14">

          {/* Left */}

          <div>

            <h2 className="text-4xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Vikash Kumar
            </h2>

            <p className="mt-6 text-gray-400 leading-8">
              Full Stack Developer focused on building modern web applications,
              AI powered software and scalable backend systems.
            </p>

          </div>

          {/* Center */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">

              <a href="/">Home</a>

              <a href="/about">About</a>

              <a href="/projects">Projects</a>

              <a href="/contact">Contact</a>

            </div>

          </div>

          {/* Right */}

          <div>

            <h3 className="text-2xl font-bold mb-6">
              Connect
            </h3>

            <div className="flex gap-5">

              <motion.a
                whileHover={{
                  scale: 1.15,
                  rotate: 8,
                }}
                href="https://github.com/vikashcse25"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-cyan-400 transition-all"
              >
                <FaGithub size={22} />
              </motion.a>

              <motion.a
                whileHover={{
                  scale: 1.15,
                  rotate: 8,
                }}
                href="https://linkedin.com/in/vikash-kumar-6a9415417"
                target="_blank"
                rel="noreferrer"
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-blue-400 transition-all"
              >
                <FaLinkedin size={22} />
              </motion.a>

              <motion.a
                whileHover={{
                  scale: 1.15,
                  rotate: 8,
                }}
                href="mailto:vikashcse25@gmail.com"
                className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-red-400 transition-all"
              >
                <FaEnvelope size={22} />
              </motion.a>

            </div>

          </div>

        </div>

        {/* Divider */}

        <div className="my-12 border-t border-white/10" />

        {/* Bottom */}

        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">

          <p className="text-gray-400 text-center">

            © {year} Vikash Kumar • Built with React, Tailwind CSS &
            Framer Motion.

          </p>

          <p className="flex items-center gap-2 text-gray-400">

            Made with

            <FaHeart className="text-red-500 animate-pulse" />

            in India

          </p>

        </div>

      </div>

      {/* Scroll Top Button */}

      <motion.button
        whileHover={{
          scale: 1.1,
          y: -5,
        }}
        whileTap={{
          scale: .95,
        }}
        onClick={scrollTop}
        className="fixed bottom-8 right-8 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 shadow-[0_0_40px_rgba(59,130,246,.5)] flex items-center justify-center"
      >
        <FaArrowUp />
      </motion.button>

    </footer>
  );
}