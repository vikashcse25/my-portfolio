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
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 lg:pt-24"
    >
      <div
        className="
        rounded-[28px]
        lg:rounded-[35px]
        border
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        overflow-hidden
        shadow-[0_25px_80px_rgba(59,130,246,.12)]
        "
      >
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center p-6 sm:p-8 lg:p-12">
          {/* LEFT */}

          <div className="flex justify-center order-1">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-cyan-500 blur-[100px] opacity-30"></div>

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
                w-[220px]
                h-[220px]
                sm:w-[280px]
                sm:h-[280px]
                md:w-[320px]
                md:h-[320px]
                lg:w-[360px]
                lg:h-[360px]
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

          <div className="order-2 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start items-center gap-3 text-green-400 font-semibold mb-5 sm:mb-6">
              <FaCircle className="text-xs animate-pulse" />
              Available for Work
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-tight">
              Vikash Kumar
            </h1>

            <h2 className="mt-4 sm:mt-5 text-lg sm:text-xl lg:text-2xl font-semibold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Full Stack MERN Developer
            </h2>

            <p className="mt-6 sm:mt-8 text-gray-300 text-sm sm:text-base lg:text-lg leading-7 sm:leading-8 lg:leading-9">
              Passionate Full Stack Developer specializing in MERN Stack,
              Artificial Intelligence integration and Cybersecurity.
              <br />
              <br />
              I enjoy building scalable web applications with beautiful
              interfaces and secure backend architectures while continuously
              learning modern technologies.
            </p>

            <div className="flex justify-center lg:justify-start items-center gap-3 mt-6 sm:mt-8 text-gray-300 text-sm sm:text-base">
              <FaMapMarkerAlt />
              Assam, India
            </div>

            {/* Buttons */}

            <div className="flex flex-col sm:flex-row gap-4 sm:gap-5 mt-8 sm:mt-10">
              <a
                href="/resume.pdf"
                className="
                w-full
                sm:w-auto
                px-6
                sm:px-8
                py-3.5
                sm:py-4
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                flex
                items-center
                justify-center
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
                w-full
                sm:w-auto
                px-6
                sm:px-8
                py-3.5
                sm:py-4
                rounded-2xl
                border
                border-white/10
                bg-white/5
                hover:bg-white/10
                transition-all
                duration-300
                flex
                items-center
                justify-center
                "
              >
                View Projects
              </a>
            </div>

            {/* Social */}

            <div className="flex justify-center lg:justify-start gap-4 sm:gap-5 mt-8 sm:mt-10">
              <a
                href="https://github.com/vikashcse25"
                target="_blank"
                rel="noreferrer"
                className="
                w-12
                h-12
                sm:w-14
                sm:h-14
                rounded-full
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-xl
                sm:text-2xl
                hover:bg-cyan-500
                hover:text-black
                transition-all
                duration-300
                "
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/vikash-kumar-6a9415417"
                target="_blank"
                rel="noreferrer"
                className="
                w-12
                h-12
                sm:w-14
                sm:h-14
                rounded-full
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-xl
                sm:text-2xl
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
                w-12
                h-12
                sm:w-14
                sm:h-14
                rounded-full
                bg-white/5
                border
                border-white/10
                flex
                items-center
                justify-center
                text-xl
                sm:text-2xl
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