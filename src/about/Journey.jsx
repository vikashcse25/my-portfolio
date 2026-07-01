import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaBriefcase,
  FaRocket,
} from "react-icons/fa";

const timeline = [
  {
    icon: <FaGraduationCap />,
    year: "2021",
    title: "Started B.Tech Journey",
    desc: "Began Computer Science & Engineering at Tezpur University and built a strong programming foundation.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <FaLaptopCode />,
    year: "2022",
    title: "Started Web Development",
    desc: "Learned HTML, CSS, JavaScript and React while developing multiple responsive websites.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <FaBriefcase />,
    year: "2024",
    title: "Full Stack Development",
    desc: "Built complete MERN Stack applications with authentication, REST APIs and MongoDB integration.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: <FaRocket />,
    year: "2025 - Present",
    title: "AI & Career Growth",
    desc: "Working on AI-integrated projects, Cybersecurity and preparing for Software Engineering opportunities.",
    color: "from-orange-500 to-yellow-500",
  },
];

export default function Journey() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-center mb-12 sm:mb-16 lg:mb-20"
      >
        <p className="uppercase tracking-[4px] sm:tracking-[6px] lg:tracking-[8px] text-cyan-400 mb-4 text-xs sm:text-sm">
          Journey
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
          My Career Timeline
        </h2>

        <p className="text-gray-400 mt-5 sm:mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-7 sm:leading-8 px-2">
          A quick overview of my academic background, development journey,
          projects and continuous learning.
        </p>
      </motion.div>

      <div className="relative">
        {/* Desktop Center Line */}
        <div className="hidden lg:block absolute left-1/2 top-0 -translate-x-1/2 w-[4px] h-full bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 rounded-full" />

        {/* Mobile Line */}
        <div className="lg:hidden absolute left-5 top-0 w-[3px] h-full bg-gradient-to-b from-cyan-500 via-blue-500 to-purple-500 rounded-full" />

        <div className="space-y-10 sm:space-y-14 lg:space-y-20">
          {timeline.map((item, index) => (
            <motion.div
              key={index}
              initial={{
                opacity: 0,
                x: index % 2 === 0 ? -80 : 80,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              className={`relative flex ${
                index % 2 === 0
                  ? "lg:flex-row"
                  : "lg:flex-row-reverse"
              } items-start lg:items-center`}
            >
              {/* Mobile Timeline Dot */}
              <div
                className={`lg:hidden absolute left-2 top-7 w-6 h-6 rounded-full bg-gradient-to-r ${item.color} border-4 border-[#050816]`}
              />

              {/* Card */}
              <div className="w-full lg:w-1/2 pl-12 lg:pl-0">
                <div
                  className="
                    relative
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-xl
                    p-6
                    sm:p-8
                    hover:border-cyan-400/40
                    hover:shadow-[0_20px_60px_rgba(59,130,246,.18)]
                    transition-all
                    duration-500
                  "
                >
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center bg-gradient-to-r ${item.color} text-xl sm:text-2xl`}
                  >
                    {item.icon}
                  </div>

                  <span className="inline-block mt-5 sm:mt-6 text-cyan-400 font-bold tracking-widest text-sm sm:text-base">
                    {item.year}
                  </span>

                  <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold mt-3 sm:mt-4">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-4 sm:mt-5 text-sm sm:text-base leading-7 sm:leading-8">
                    {item.desc}
                  </p>
                </div>
              </div>

              {/* Desktop Circle */}
              <div className="hidden lg:flex w-20 justify-center">
                <div
                  className={`
                    w-8
                    h-8
                    rounded-full
                    bg-gradient-to-r
                    ${item.color}
                    border-4
                    border-[#050816]
                    shadow-[0_0_30px_rgba(59,130,246,.6)]
                  `}
                />
              </div>

              <div className="hidden lg:block lg:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}