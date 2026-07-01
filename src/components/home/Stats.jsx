import { motion } from "framer-motion";
import {
  FaCode,
  FaProjectDiagram,
  FaUserGraduate,
  FaCertificate,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaCode size={30} />,
    number: 15,
    suffix: "+",
    title: "Technologies",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <FaProjectDiagram size={30} />,
    number: 5,
    suffix: "+",
    title: "Projects",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <FaUserGraduate size={30} />,
    number: 1,
    suffix: "+",
    title: "Internship",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: <FaCertificate size={30} />,
    number: 5,
    suffix: "+",
    title: "Certificates",
    color: "from-blue-500 to-indigo-500",
  },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
      {/* Heading */}

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="
          text-3xl
          sm:text-4xl
          lg:text-5xl
          font-bold
          text-center
        "
      >
        Portfolio Overview
      </motion.h2>

      <p
        className="
          text-center
          text-gray-400
          mt-5
          mb-12
          md:mb-16
          text-base
          sm:text-lg
          max-w-2xl
          mx-auto
        "
      >
        A quick snapshot of my journey and experience.
      </p>

      {/* Cards */}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 lg:gap-8">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            transition={{ duration: 0.3 }}
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-5
              sm:p-7
              lg:p-8
              text-center
              group
            "
          >
            {/* Hover Glow */}

            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-20 duration-500 bg-gradient-to-br ${item.color}`}
            />

            {/* Icon */}

            <div
              className={`
                relative
                z-10
                w-14
                h-14
                sm:w-16
                sm:h-16
                mx-auto
                rounded-2xl
                flex
                items-center
                justify-center
                bg-gradient-to-br
                ${item.color}
              `}
            >
              {item.icon}
            </div>

            {/* Number */}

            <h2 className="relative z-10 text-3xl sm:text-4xl lg:text-5xl font-bold mt-6 sm:mt-8">
              {item.number}
              {item.suffix}
            </h2>

            {/* Title */}

            <p className="relative z-10 text-gray-400 mt-3 text-sm sm:text-base lg:text-lg">
              {item.title}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}