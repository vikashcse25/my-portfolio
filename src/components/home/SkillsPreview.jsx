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
    <section className="relative py-36 overflow-hidden">

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 top-0 w-[550px] h-[550px] rounded-full bg-cyan-500/10 blur-[170px]" />

        <div className="absolute right-0 bottom-0 w-[650px] h-[650px] rounded-full bg-purple-500/10 blur-[170px]" />

      </div>

      <div className="max-w-7xl mx-auto px-8">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-24"
        >

          <p className="uppercase tracking-[8px] text-cyan-400 mb-5">

            Skills

          </p>

          <h2 className="text-6xl font-black">

            Technical

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              {" "}Expertise

            </span>

          </h2>

          <p className="text-gray-400 mt-8 max-w-3xl mx-auto text-xl leading-9">

            Technologies, programming languages and modern tools
            I use to build scalable software.

          </p>

        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">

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
              rounded-[32px]
              border
              border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              overflow-hidden
              p-8
              relative
              "
            >

              <div
                className={`absolute inset-0 opacity-0 hover:opacity-20 duration-500 bg-gradient-to-br ${skill.color}`}
              />

              <div
                className={`
                w-16
                h-16
                rounded-2xl
                flex
                items-center
                justify-center
                text-3xl
                bg-gradient-to-br
                ${skill.color}
                `}
              >

                {icons[index]}

              </div>

              <h3 className="text-3xl font-bold mt-8">

                {skill.category}

              </h3>

              <div className="mt-10 space-y-7">
                              {skill.items.map((item, i) => (

                <div key={i}>

                  <div className="flex justify-between mb-3">

                    <span className="font-medium">

                      {item.name}

                    </span>

                    <span className="text-cyan-400 font-semibold">

                      {item.level}%

                    </span>

                  </div>

                  <div className="w-full h-3 rounded-full bg-white/10 overflow-hidden">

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

              <div className="mt-10 flex justify-between items-center">

                <span className="text-gray-400">

                  Professional Level

                </span>

                <span className="px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/20">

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
              