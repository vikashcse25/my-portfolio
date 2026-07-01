import { motion } from "framer-motion";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaDownload,
  FaMapMarkerAlt,
  FaCircle,
} from "react-icons/fa";

import profile from "../assets/picture.png";

export default function ProfileCard() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 70 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="max-w-7xl mx-auto px-8 pt-24"
    >
      <div
        className="
        rounded-[35px]
        border
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        overflow-hidden
        shadow-[0_25px_80px_rgba(59,130,246,.12)]
        "
      >
        <div className="grid lg:grid-cols-2 gap-14 items-center p-12">

          {/* LEFT */}

          <div className="flex justify-center">

            <div className="relative">

              <div className="absolute inset-0 rounded-full bg-cyan-500 blur-[120px] opacity-30"></div>

              <motion.img
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 5,
                }}
                src={profile}
                alt="profile"
                className="
                relative
                z-20
                w-[360px]
                h-[360px]
                rounded-full
                object-cover
                border-4
                border-cyan-500/40
                shadow-[0_0_80px_rgba(59,130,246,.45)]
                "
              />

            </div>

          </div>

          {/* RIGHT */}

          <div>

            <div className="flex items-center gap-3 text-green-400 font-semibold mb-6">

              <FaCircle className="text-xs animate-pulse" />

              Available for Work

            </div>

            <h1 className="text-6xl font-black">

              Vikash Kumar

            </h1>

            <h2 className="mt-5 text-2xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">

              Full Stack MERN Developer

            </h2>

            <p className="mt-8 text-gray-300 leading-9 text-lg">

              Passionate Full Stack Developer specializing in MERN Stack,
              Artificial Intelligence integration and Cybersecurity.

              I enjoy building scalable web applications with beautiful
              interfaces and secure backend architectures while continuously
              learning modern technologies.

            </p>

            <div className="flex items-center gap-3 mt-8 text-gray-300">

              <FaMapMarkerAlt />

              Assam, India

            </div>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-10">

              <a
                href="/resume.pdf"
                className="
                px-8
                py-4
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                flex
                items-center
                gap-3
                font-semibold
                hover:scale-105
                transition-all
                duration-300
                "
              >
                <FaDownload />

                Download Resume
              </a>

              <a
                href="/projects"
                className="
                px-8
                py-4
                rounded-2xl
                border
                border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all
                duration-300
                "
              >
                View Projects
              </a>

            </div>

            {/* Social */}

            <div className="flex gap-5 mt-10">

              <a
                href="https://github.com/vikashcse25"
                target="_blank"
                className="
                w-14
                h-14
                rounded-full
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-2xl
                hover:bg-cyan-500
                hover:text-black
                transition-all
                duration-300
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                className="
                w-14
                h-14
                rounded-full
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-2xl
                hover:bg-blue-500
                transition-all
                duration-300
                "
              >
                <FaLinkedin />
              </a>

              <a
                href="mailto:vikashcse25@gmail.com"
                className="
                w-14
                h-14
                rounded-full
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-2xl
                hover:bg-red-500
                transition-all
                duration-300
                "
              >
                <FaEnvelope />
              </a>

            </div>

          </div>

        </div>
      </div>
    </motion.section>
  );
}