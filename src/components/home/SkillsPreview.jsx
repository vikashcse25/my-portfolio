import { motion } from "framer-motion";
import {
  FaLaptopCode,
  FaServer,
  FaCode,
  FaTools,
} from "react-icons/fa";

import skills from "../../data/skills";

const icons = [
  <FaLaptopCode />,
  <FaServer />,
  <FaCode />,
  <FaTools />,
];

export default function SkillsPreview() {
  return (
    <section className="relative py-20 md:py-28 lg:py-36 overflow-hidden">

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 top-0 w-[350px] sm:w-[450px] lg:w-[550px] h-[350px] sm:h-[450px] lg:h-[550px] rounded-full bg-cyan-500/10 blur-[140px] lg:blur-[170px]" />

        <div className="absolute right-0 bottom-0 w-[400px] sm:w-[500px] lg:w-[650px] h-[400px] sm:h-[500px] lg:h-[650px] rounded-full bg-purple-500/10 blur-[140px] lg:blur-[170px]" />

      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-14 md:mb-20 lg:mb-24"
        >

          <p className="uppercase tracking-[4px] md:tracking-[8px] text-cyan-400 mb-4">

            Skills

          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black">

            Technical

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              {" "}Expertise

            </span>

          </h2>

          <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-base sm:text-lg lg:text-xl leading-7 lg:leading-9 px-2">

            Technologies, programming languages and modern tools
            I use to build scalable software.

          </p>

        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">

          {skills.map((skill, index) => (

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
              rounded-2xl
              lg:rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              overflow-hidden
              p-5
              sm:p-6
              lg:p-8
              relative
              "
            >

              <div
                className={`absolute inset-0 opacity-0 hover:opacity-20 duration-500 bg-gradient-to-br ${skill.color}`}
              />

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
                bg-gradient-to-br
                ${skill.color}
                `}
              >

                {icons[index]}

              </div>

              <h3 className="text-2xl lg:text-3xl font-bold mt-6 lg:mt-8">

                {skill.category}

              </h3>

              <div className="mt-6 lg:mt-10 space-y-5 lg:space-y-7">
                                {skill.items.map((item, i) => (

                  <div key={i}>

                    <div className="flex justify-between mb-2 lg:mb-3">

                      <span className="font-medium text-sm sm:text-base">

                        {item.name}

                      </span>

                      <span className="text-cyan-400 font-semibold text-sm sm:text-base">

                        {item.level}%

                      </span>

                    </div>

                    <div className="w-full h-2.5 lg:h-3 rounded-full bg-white/10 overflow-hidden">

                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{
                          width: `${item.level}%`,
                        }}
                        viewport={{ once: true }}
                        transition={{
                          duration: 1.2,
                          delay: i * .12,
                        }}
                        className={`
                        h-full
                        rounded-full
                        bg-gradient-to-r
                        ${skill.color}
                        `}
                      />

                    </div>

                  </div>

                ))}

              </div>

              <div className="mt-8 lg:mt-10 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

                <span className="text-gray-400 text-sm sm:text-base">

                  Professional Level

                </span>

                <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/20 text-sm">

                  Advanced

                </span>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>

  );
}                         