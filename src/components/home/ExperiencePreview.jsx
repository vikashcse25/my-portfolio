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
    <section className="relative py-36 overflow-hidden">

      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 top-20 w-[500px] h-[500px] rounded-full bg-blue-500/10 blur-[180px]" />

        <div className="absolute right-0 bottom-0 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[180px]" />

      </div>

      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-28"
        >

          <p className="uppercase tracking-[8px] text-cyan-400 mb-5">

            Experience

          </p>

          <h2 className="text-6xl font-black">

            My

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              {" "}Journey

            </span>

          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-xl leading-9">

            Internship, education and real-world development
            experience that shaped my journey.

          </p>

        </motion.div>

        {/* Timeline */}

        <div className="relative">

          {/* Vertical Line */}

          <div className="absolute left-7 top-0 bottom-0 w-[3px] bg-white/10 lg:left-1/2 lg:-translate-x-1/2" />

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
              className={`relative flex items-center mb-24 ${
                index % 2 === 0
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              }`}
            >

              {/* Dot */}

              <div
                className={`
                absolute
                left-4
                lg:left-1/2
                lg:-translate-x-1/2
                w-8
                h-8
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
                  y: -10,
                  scale: 1.02,
                }}
                className="
                ml-16
                lg:ml-0
                lg:w-[46%]
                rounded-[32px]
                border
                border-white/10
                bg-white/[0.05]
                backdrop-blur-2xl
                p-8
                relative
                overflow-hidden
                "
              >

                <div
                  className={`absolute inset-0 opacity-0 hover:opacity-20 duration-500 bg-gradient-to-br ${item.color}`}
                />

                {/* Header */}

                <div className="flex items-center gap-5">

                  <div
                    className={`
                    w-16
                    h-16
                    rounded-2xl
                    flex
                    items-center
                    justify-center
                    text-3xl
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
                      text-sm
                      font-semibold
                      bg-gradient-to-r
                      ${item.color}
                      `}
                    >
                      {item.type}
                    </span>

                    <h3 className="text-3xl font-bold mt-4">

                      {item.role}

                    </h3>

                    <p className="text-cyan-400 mt-2">

                      {item.company}

                    </p>

                  </div>

                </div>

                {/* Meta */}

                <div className="flex flex-wrap gap-6 mt-8 text-gray-400">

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

                <p className="text-gray-300 leading-8 mt-8">

                  {item.description}

                </p>

                {/* Achievements */}

                <div className="mt-10 space-y-4">

                  {item.achievements.map((point, i) => (

                    <div
                      key={i}
                      className="flex items-start gap-3"
                    >

                      <FaCheckCircle className="text-cyan-400 mt-1" />

                      <span className="text-gray-300">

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