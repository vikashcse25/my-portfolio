import { motion } from "framer-motion";
import { FaArrowRight, FaDownload } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-20 lg:py-28">
      {/* Background Glow */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-1/2 w-[320px] sm:w-[500px] lg:w-[700px] h-[320px] sm:h-[500px] lg:h-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            relative
            overflow-hidden
            rounded-[28px]
            sm:rounded-[40px]
            border
            border-white/10
            bg-white/[0.05]
            backdrop-blur-2xl
            px-6
            sm:px-10
            lg:px-16
            py-12
            sm:py-16
            text-center
          "
        >
          {/* Glow */}

          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-blue-500/10 to-purple-500/10" />

          <div className="relative z-10">
            <p className="uppercase tracking-[4px] sm:tracking-[8px] text-cyan-400 text-xs sm:text-sm">
              Let's Work Together
            </p>

            <h2
              className="
                mt-5
                text-3xl
                sm:text-5xl
                lg:text-6xl
                font-black
                leading-tight
              "
            >
              Ready To Build Something
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                Amazing?
              </span>
            </h2>

            <p
              className="
                mt-6
                text-gray-400
                text-base
                sm:text-lg
                max-w-3xl
                mx-auto
                leading-8
              "
            >
              I'm open to Full Stack Development, MERN Stack,
              AI-based Applications, Freelance Projects and
              Software Engineering opportunities.
            </p>

            <div
              className="
                mt-10
                flex
                flex-col
                sm:flex-row
                justify-center
                items-center
                gap-5
              "
            >
              <a
                href="/contact"
                className="
                  w-full
                  sm:w-auto
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  px-8
                  py-4
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  font-semibold
                  hover:scale-105
                  transition-all
                  duration-300
                  shadow-[0_0_40px_rgba(59,130,246,.4)]
                "
              >
                Contact Me
                <FaArrowRight />
              </a>

              <a
                href="/resume.pdf"
                className="
                  w-full
                  sm:w-auto
                  inline-flex
                  items-center
                  justify-center
                  gap-3
                  px-8
                  py-4
                  rounded-2xl
                  border
                  border-white/15
                  bg-white/5
                  hover:bg-white/10
                  hover:border-cyan-400
                  transition-all
                  duration-300
                "
              >
                Download Resume
                <FaDownload />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}