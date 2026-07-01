import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaGraduationCap,
  FaLaptopCode,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

import experience from "../../data/experience";

const icons = {
  Internship: <FaBriefcase />,
  Freelancing: <FaLaptopCode />,
  Education: <FaGraduationCap />,
};

export default function ExperiencePreview() {
  return (
    <section className="relative py-20 md:py-28 lg:py-36 overflow-hidden">
      {/* Background */}

      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 top-20 w-[250px] h-[250px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] rounded-full bg-blue-500/10 blur-[120px] lg:blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[260px] h-[260px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] rounded-full bg-purple-500/10 blur-[120px] lg:blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-14 md:mb-20 lg:mb-28"
        >
          <p className="uppercase tracking-[4px] sm:tracking-[8px] text-cyan-400 text-xs sm:text-sm mb-4">
            Experience
          </p>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight">
            My{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Journey
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl leading-7 sm:leading-9">
            Internship, education and real-world development experience that
            shaped my journey.
          </p>
        </motion.div>

        {/* Timeline */}

        <div className="relative">
          {/* Vertical Line */}

          <div className="absolute left-4 sm:left-6 top-0 bottom-0 w-[2px] bg-white/10 lg:left-1/2 lg:-translate-x-1/2" />

          {experience.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 70 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .7,
                delay: index * .15,
              }}
              className={`relative flex items-center mb-12 md:mb-20 lg:mb-24 ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              }`}
            >
              {/* Timeline Dot */}

              <div
                className={`
                  absolute
                  left-1
                  sm:left-3
                  lg:left-1/2
                  lg:-translate-x-1/2
                  w-6
                  h-6
                  sm:w-8
                  sm:h-8
                  rounded-full
                  bg-gradient-to-r
                  ${item.color}
                  border-4
                  border-[#050816]
                  z-20
                `}
              />

              {/* Card */}

              <motion.div
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="
                  ml-10
                  sm:ml-16
                  lg:ml-0
                  lg:w-[46%]
                  rounded-3xl
                  border
                  border-white/10
                  bg-white/[0.05]
                  backdrop-blur-2xl
                  p-5
                  sm:p-8
                  relative
                  overflow-hidden
                "
              >
                <div
                  className={`absolute inset-0 opacity-0 hover:opacity-20 duration-500 bg-gradient-to-br ${item.color}`}
                />

                {/* Header */}

                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-5">
                  <div
                    className={`
                      w-14
                      h-14
                      sm:w-16
                      sm:h-16
                      rounded-2xl
                      flex
                      items-center
                      justify-center
                      text-2xl
                      sm:text-3xl
                      bg-gradient-to-r
                      ${item.color}
                    `}
                  >
                    {icons[item.type]}
                  </div>

                  <div>
                    <span
                      className={`
                        inline-block
                        px-4
                        py-2
                        rounded-full
                        text-xs
                        sm:text-sm
                        font-semibold
                        bg-gradient-to-r
                        ${item.color}
                      `}
                    >
                      {item.type}
                    </span>

                    <h3 className="text-xl sm:text-3xl font-bold mt-4 leading-snug">
                      {item.role}
                    </h3>

                    <p className="text-cyan-400 mt-2 text-sm sm:text-base">
                      {item.company}
                    </p>
                  </div>
                </div>

                {/* Meta */}

                <div className="relative z-10 flex flex-col sm:flex-row sm:flex-wrap gap-4 sm:gap-6 mt-7 text-gray-400 text-sm sm:text-base">
                  <div className="flex items-center gap-2">
                    <FaCalendarAlt />
                    {item.duration}
                  </div>

                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt />
                    {item.location}
                  </div>
                </div>

                {/* Description */}

                <p className="relative z-10 text-gray-300 leading-7 sm:leading-8 mt-7 text-sm sm:text-base">
                  {item.description}
                </p>

                {/* Achievements */}

                <div className="relative z-10 mt-8 space-y-4">
                  {item.achievements.map((point, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3"
                    >
                      <FaCheckCircle className="text-cyan-400 mt-1 flex-shrink-0" />

                      <span className="text-gray-300 text-sm sm:text-base leading-6">
                        {point}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}