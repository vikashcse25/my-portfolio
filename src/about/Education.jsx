import { motion } from "framer-motion";
import {
  FaUniversity,
  FaSchool,
  FaAward,
} from "react-icons/fa";

const education = [
  {
    icon: <FaUniversity />,
    title: "B.Tech in Computer Science & Engineering",
    institute: "Tezpur University, Assam",
    year: "2021 - 2025",
    score: "CGPA: 7.56",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <FaSchool />,
    title: "Higher Secondary (Class XII)",
    institute: "BSEB",
    year: "2020",
    score: "74%",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <FaAward />,
    title: "Secondary (Class X)",
    institute: "BSEB",
    year: "2018",
    score: "70%",
    color: "from-orange-500 to-yellow-500",
  },
];

export default function Education() {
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
          Education
        </p>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black leading-tight">
          Academic Background
        </h2>

        <p className="text-gray-400 mt-5 sm:mt-6 max-w-3xl mx-auto text-base sm:text-lg leading-7 sm:leading-8 px-2">
          My educational journey that built a strong foundation in
          Computer Science, Software Engineering and Problem Solving.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {education.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.7,
              delay: index * 0.15,
            }}
            whileHover={{
              y: -10,
              scale: 1.02,
            }}
            className="
              relative
              overflow-hidden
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
              className={`
                w-14
                h-14
                sm:w-16
                sm:h-16
                rounded-2xl
                flex
                items-center
                justify-center
                bg-gradient-to-r
                ${item.color}
                text-xl
                sm:text-2xl
              `}
            >
              {item.icon}
            </div>

            <h3 className="text-xl sm:text-2xl font-bold mt-6 sm:mt-8 leading-8">
              {item.title}
            </h3>

            <p className="text-cyan-400 mt-4 sm:mt-5 font-semibold text-sm sm:text-base">
              {item.institute}
            </p>

            <div className="flex justify-between items-center mt-6 sm:mt-8 text-sm sm:text-base text-gray-400 gap-4">
              <span>{item.year}</span>

              <span className="font-semibold text-white whitespace-nowrap">
                {item.score}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}