import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import projects from "../data/projects";

export default function Projects() {
  return (
    <section className="relative min-h-screen overflow-hidden py-24">
      {/* Background */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] rounded-full bg-cyan-500/10 blur-[180px]" />
        <div className="absolute right-0 bottom-0 w-[400px] sm:w-[650px] h-[400px] sm:h-[650px] rounded-full bg-purple-500/10 blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14 sm:mb-20"
        >
          <p className="uppercase tracking-[5px] sm:tracking-[8px] text-cyan-400">
            Portfolio
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>

          <p className="mt-6 max-w-3xl mx-auto text-gray-400 text-base sm:text-lg leading-8">
            A collection of full-stack applications built using modern
            technologies with clean UI and scalable architecture.
          </p>
        </motion.div>

        {/* Grid */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                group
                overflow-hidden
                rounded-[28px]
                border
                border-white/10
                bg-white/[0.05]
                backdrop-blur-xl
                hover:border-cyan-400/40
                transition-all
                duration-500
              "
            >
              {/* Image */}

              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="
                    w-full
                    h-52
                    sm:h-60
                    object-cover
                    transition-all
                    duration-700
                    group-hover:scale-110
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />

                {project.featured && (
                  <span className="absolute top-4 left-4 px-3 py-2 rounded-full bg-cyan-500 text-black text-xs font-bold">
                    ⭐ Featured
                  </span>
                )}
              </div>

              {/* Content */}

              <div className="p-6 flex flex-col h-full">
                <h2 className="text-2xl font-bold">
                  {project.title}
                </h2>

                <p className="mt-4 text-gray-400 leading-7 text-sm sm:text-base">
                  {project.description}
                </p>

                {/* Tech */}

                <div className="flex flex-wrap gap-2 mt-6">
                  {project.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-3
                        py-2
                        rounded-full
                        text-xs
                        bg-white/10
                        border
                        border-white/10
                        hover:bg-cyan-500
                        hover:text-black
                        transition
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}

                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1
                      flex
                      justify-center
                      items-center
                      gap-2
                      py-3
                      rounded-xl
                      bg-white/10
                      hover:bg-blue-600
                      transition
                    "
                  >
                    <FaGithub />
                    GitHub
                  </a>

                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex-1
                      flex
                      justify-center
                      items-center
                      gap-2
                      py-3
                      rounded-xl
                      bg-gradient-to-r
                      from-cyan-500
                      to-blue-600
                      hover:scale-105
                      transition
                    "
                  >
                    Live
                    <FaExternalLinkAlt size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}