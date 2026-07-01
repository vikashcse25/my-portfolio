import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";

import projects from "../../data/projects";

export default function FeaturedProjects() {
  return (
    <section className="relative py-20 md:py-28 lg:py-32 overflow-hidden">
      {/* Background */}

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[300px] sm:w-[500px] sm:h-[500px] lg:w-[700px] lg:h-[700px] rounded-full bg-blue-600/10 blur-[120px] lg:blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="uppercase tracking-[4px] sm:tracking-[8px] text-blue-400 text-xs sm:text-sm mb-4">
            Portfolio
          </p>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>

          <p className="text-gray-400 mt-6 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-7 sm:leading-9">
            A collection of real-world applications built with modern
            technologies, scalable architecture and premium user experience.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .7,
                delay: index * .15,
              }}
              whileHover={{
                y: -10,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                flex
                flex-col
                hover:border-cyan-400/40
                hover:shadow-[0_25px_80px_rgba(59,130,246,.25)]
                transition-all
                duration-500
              "
            >
              {/* Hover Glow */}

              <div
                className="
                  absolute
                  inset-0
                  rounded-3xl
                  opacity-0
                  group-hover:opacity-100
                  duration-700
                  bg-gradient-to-r
                  from-cyan-500/20
                  via-blue-500/20
                  to-purple-500/20
                  blur-2xl
                "
              />

              {/* Reflection */}

              <div
                className="
                  absolute
                  -top-40
                  -left-40
                  w-60
                  h-[200%]
                  rotate-12
                  bg-white/5
                  blur-xl
                  opacity-0
                  group-hover:opacity-100
                  group-hover:translate-x-[500px]
                  transition-all
                  duration-1000
                "
              />

              {/* Image */}

              <div className="relative overflow-hidden rounded-t-3xl">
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
                    group-hover:brightness-110
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />

                {project.featured && (
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-2 rounded-full bg-cyan-500 text-black text-xs sm:text-sm font-bold">
                      ⭐ Featured
                    </span>
                  </div>
                )}
              </div>

              {/* Content */}

              <div className="p-5 sm:p-7 flex flex-col flex-1">
                <h3 className="text-2xl sm:text-3xl font-bold leading-tight">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-5 leading-7 sm:leading-8 text-sm sm:text-base">
                  {project.description}
                </p>

                {/* Tech Stack */}

                <div className="flex flex-wrap gap-2 sm:gap-3 mt-7">
                  {(project.technologies || []).map((tech, i) => (
                    <span
                      key={i}
                      className="
                        px-3
                        py-2
                        rounded-full
                        bg-white/10
                        hover:bg-cyan-500
                        hover:text-black
                        transition-all
                        duration-300
                        border
                        border-white/10
                        text-xs
                        sm:text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}

                <div className="flex flex-col sm:flex-row gap-3 sm:justify-between mt-auto pt-8">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      flex
                      justify-center
                      items-center
                      gap-2
                      px-5
                      py-3
                      rounded-xl
                      bg-white/5
                      hover:bg-blue-600
                      hover:scale-105
                      transition-all
                      duration-300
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
                      flex
                      justify-center
                      items-center
                      gap-2
                      px-5
                      py-3
                      rounded-xl
                      bg-gradient-to-r
                      from-blue-600
                      to-purple-600
                      hover:scale-105
                      transition-all
                    "
                  >
                    Live
                    <FaExternalLinkAlt size={14} />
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