import { motion } from "framer-motion";
import {
  FaUserAstronaut,
  FaLaptopCode,
  FaFolderOpen,
  FaBriefcase,
  FaCertificate,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function QuickCards() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "About Me",
      desc: "Education, journey, leadership and my story.",
      icon: <FaUserAstronaut size={30} />,
      color: "from-blue-500 to-cyan-400",
      path: "/about",
    },
    {
      title: "Skills",
      desc: "Tech stack, languages & tools I work with.",
      icon: <FaLaptopCode size={30} />,
      color: "from-green-500 to-emerald-400",
      path: "/",
    },
    {
      title: "Projects",
      desc: "Explore my best development projects.",
      icon: <FaFolderOpen size={30} />,
      color: "from-purple-500 to-pink-500",
      path: "/projects",
    },
    {
      title: "Experience",
      desc: "Internships & Freelancing journey.",
      icon: <FaBriefcase size={30} />,
      color: "from-orange-500 to-yellow-400",
      path: "/",
    },
    {
      title: "Certificates",
      desc: "Courses, certifications & achievements.",
      icon: <FaCertificate size={30} />,
      color: "from-indigo-500 to-blue-400",
      path: "/",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-24">
      {/* Heading */}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center leading-tight">
        Explore My Portfolio
      </h2>

      <p className="text-center text-gray-400 text-base sm:text-lg mt-5 mb-12 md:mb-16 max-w-2xl mx-auto">
        Everything you need to know about me.
      </p>

      {/* Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-6 lg:gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.03,
            }}
            transition={{ duration: 0.35 }}
            onClick={() => navigate(card.path)}
            className="
              relative
              overflow-hidden
              rounded-3xl
              border
              border-white/10
              bg-white/5
              backdrop-blur-xl
              p-6
              sm:p-7
              cursor-pointer
              group
              transition-all
              duration-500
            "
          >
            {/* Hover Glow */}

            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-20 duration-500 bg-gradient-to-br ${card.color}`}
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
                rounded-2xl
                flex
                items-center
                justify-center
                bg-gradient-to-br
                ${card.color}
              `}
            >
              {card.icon}
            </div>

            {/* Title */}

            <h3 className="relative z-10 text-xl sm:text-2xl font-bold mt-6 sm:mt-8">
              {card.title}
            </h3>

            {/* Description */}

            <p className="relative z-10 text-gray-400 mt-4 leading-7 text-sm sm:text-base">
              {card.desc}
            </p>

            {/* Button */}

            <div className="relative z-10 mt-8 sm:mt-10 text-cyan-400 font-semibold group-hover:translate-x-2 transition-all duration-300">
              View Details →
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}