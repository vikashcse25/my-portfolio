import CountUp from "react-countup";
import { motion } from "framer-motion";
import {
  FaCode,
  FaProjectDiagram,
  FaUserGraduate,
  FaCertificate,
} from "react-icons/fa";

const stats = [
  {
    icon: <FaCode size={34} />,
    number: 15,
    suffix: "+",
    title: "Technologies",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: <FaProjectDiagram size={34} />,
    number: 5,
    suffix: "+",
    title: "Projects",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: <FaUserGraduate size={34} />,
    number: 1,
    suffix: "+",
    title: "Internship",
    color: "from-orange-500 to-yellow-500",
  },
  {
    icon: <FaCertificate size={34} />,
    number: 5,
    suffix: "+",
    title: "Certificates",
    color: "from-blue-500 to-indigo-500",
  },
];

export default function Stats() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: .6 }}
        viewport={{ once: true }}
        className="text-5xl font-bold text-center"
      >
        Portfolio Overview
      </motion.h2>

      <p className="text-center text-gray-400 mt-5 mb-16">
        A quick snapshot of my journey and experience.
      </p>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">

        {stats.map((item, index) => (

          <motion.div
            key={index}
            whileHover={{
              y: -10,
              scale: 1.04,
            }}
            className="rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 text-center relative overflow-hidden group"
          >

            <div
              className={`absolute inset-0 opacity-0 group-hover:opacity-20 duration-500 bg-gradient-to-br ${item.color}`}
            />

            <div
              className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center bg-gradient-to-br ${item.color}`}
            >
              {item.icon}
            </div>

           <h2 className="text-5xl font-bold mt-8">
  {item.number}
  {item.suffix}
</h2>

            <p className="text-gray-400 mt-3 text-lg">
              {item.title}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}