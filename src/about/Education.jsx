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
    <section className="max-w-7xl mx-auto px-8 py-28">

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .8 }}
        viewport={{ once: true }}
        className="text-center mb-20"
      >

        <p className="uppercase tracking-[8px] text-cyan-400 mb-4">
          Education
        </p>

        <h2 className="text-5xl font-black">
          Academic Background
        </h2>

        <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
          My educational journey that built a strong foundation in
          Computer Science, Software Engineering and Problem Solving.
        </p>

      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">

        {education.map((item, index) => (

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
              y: -12,
              scale: 1.03,
            }}
            className="
            relative
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-white/5
            backdrop-blur-xl
            p-8
            hover:border-cyan-400/40
            hover:shadow-[0_25px_80px_rgba(59,130,246,.18)]
            transition-all
            duration-500
            "
          >

            <div
              className={`
              w-16
              h-16
              rounded-2xl
              flex
              items-center
              justify-center
              bg-gradient-to-r
              ${item.color}
              text-2xl
              `}
            >
              {item.icon}
            </div>

            <h3 className="text-2xl font-bold mt-8 leading-9">
              {item.title}
            </h3>

            <p className="text-cyan-400 mt-5 font-semibold">
              {item.institute}
            </p>

            <div className="flex justify-between mt-8 text-gray-400">

              <span>{item.year}</span>

              <span className="font-semibold text-white">
                {item.score}
              </span>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}