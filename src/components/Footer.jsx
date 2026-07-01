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
    <footer className="relative mt-20 sm:mt-28 lg:mt-32 overflow-hidden border-t border-white/10 bg-[#050816]">
      {/* Background */}

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-1/2 top-0 h-[300px] sm:h-[420px] w-[320px] sm:w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[140px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20">
        {/* Top */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14">
          {/* Left */}

          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Vikash Kumar
            </h2>

            <p className="mt-5 text-sm sm:text-base text-gray-400 leading-7 sm:leading-8">
              Full Stack MERN Developer passionate about building modern web
              applications, AI-powered software and scalable backend systems.
            </p>
          </div>

          {/* Center */}

          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">
              <a
                href="/"
                className="hover:text-cyan-400 transition"
              >
                Home
              </a>

              <a
                href="/about"
                className="hover:text-cyan-400 transition"
              >
                About
              </a>

              <a
                href="/projects"
                className="hover:text-cyan-400 transition"
              >
                Projects
              </a>

              <a
                href="/contact"
                className="hover:text-cyan-400 transition"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Right */}

          <div className="text-center lg:text-right">
            <h3 className="text-xl sm:text-2xl font-bold mb-6">
              Connect
            </h3>

            <div className="flex justify-center lg:justify-end gap-4">
              <motion.a
                whileHover={{ scale: 1.12, rotate: 8 }}
                href="https://github.com/vikashcse25"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-cyan-400 transition"
              >
                <FaGithub size={20} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.12, rotate: 8 }}
                href="https://linkedin.com/in/vikash-kumar-6a9415417"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-blue-400 transition"
              >
                <FaLinkedin size={20} />
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.12, rotate: 8 }}
                href="mailto:vikashcse25@gmail.com"
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:text-red-400 transition"
              >
                <FaEnvelope size={20} />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Divider */}

        <div className="my-10 sm:my-12 border-t border-white/10" />

        {/* Bottom */}

        <div className="flex flex-col lg:flex-row justify-between items-center gap-5 text-center">
          <p className="text-gray-400 text-sm sm:text-base leading-7">
            © {year} Vikash Kumar • Built with React, Tailwind CSS &
            Framer Motion.
          </p>

          <p className="flex items-center gap-2 text-gray-400 text-sm sm:text-base">
            Made with
            <FaHeart className="text-red-500 animate-pulse" />
            in India 🇮🇳
          </p>
        </div>
      </div>

      {/* Scroll Top */}

      <motion.button
        whileHover={{ scale: 1.1, y: -5 }}
        whileTap={{ scale: 0.95 }}
        onClick={scrollTop}
        className="
          fixed
          bottom-5
          right-5
          sm:bottom-8
          sm:right-8
          z-50
          w-12
          h-12
          sm:w-14
          sm:h-14
          rounded-full
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          shadow-[0_0_35px_rgba(59,130,246,.5)]
          flex
          items-center
          justify-center
        "
      >
        <FaArrowUp className="text-sm sm:text-base" />
      </motion.button>
    </footer>
  );
}