import { motion } from "framer-motion";
import {
  FaUserGraduate,
  FaCode,
  FaLaptopCode,
  FaLocationDot,
  FaEnvelope,
  FaArrowRight,
  FaDownload,
  FaCircleCheck,
} from "react-icons/fa6";

import profile from "../../assets/picture.png";
import about from "../../data/about";

export default function AboutPreview() {
  return (
    <section className="relative py-20 md:py-28 lg:py-36 overflow-hidden">

      {/* ================= BACKGROUND ================= */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute bottom-0 right-0 w-[650px] h-[650px] rounded-full bg-purple-600/10 blur-[180px]" />

      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        {/* ================= HEADING ================= */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-14 md:mb-20 lg:mb-24"
        >

          <p className="uppercase tracking-[4px] md:tracking-[8px] text-cyan-400 mb-4">

            About

          </p>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black">

            Know

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              {" "}Me

            </span>

          </h2>

          <p className="text-gray-400 mt-6 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-7 lg:leading-9 px-2">

            A passionate Full Stack Developer focused on building scalable,
            secure and AI powered web applications.

          </p>

        </motion.div>

        {/* ================= GRID ================= */}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* ====================================================== */}
          {/* LEFT SIDE */}
          {/* ====================================================== */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="relative order-2 lg:order-1"
          >

            {/* Glow */}

            <div className="absolute inset-0 rounded-[40px] bg-gradient-to-r from-cyan-500/20 to-purple-500/20 blur-3xl" />

            {/* Card */}

            <div
              className="
relative
rounded-[25px]
lg:rounded-[40px]
              border
              border-white/10
              bg-white/[0.05]
              backdrop-blur-2xl
              overflow-hidden
              p-5 sm:p-8 lg:p-10
              "
            >

              {/* Top Badge */}

              <div
                className="
                inline-flex
                items-center
                gap-2
                px-5
                py-2
                rounded-full
                bg-green-500/10
                border
                border-green-500/20
                text-green-400
                mb-8
                "
              >

                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>

                Available for Work

              </div>

              {/* Image */}

              <div className="relative flex justify-center">

                <div
                  className="
                  absolute
                  w-52
h-52
sm:w-64
sm:h-64
lg:w-72
lg:h-72
                  rounded-full
                  bg-cyan-500/20
                  blur-3xl
                  "
                />

                <motion.img
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    repeat: Infinity,
                    duration: 5,
                  }}
                  src={profile}
                  alt="Profile"
                  className="
relative
z-20
w-48
h-48
sm:w-60
sm:h-60
lg:w-72
lg:h-72
object-cover
rounded-full
border-4
border-cyan-400/20
"
                />

              </div>

              {/* Name */}

              <h3 className="text-center text-3xl lg:text-4xl font-black mt-8">

                {about.name}

              </h3>

              <p className="text-center text-cyan-400 mt-3 text-lg">

                {about.title}

              </p>

              {/* Info Cards */}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8">

                <div className="rounded-2xl bg-white/5 border border-white/10 p-4 sm:p-5">

                  <FaUserGraduate className="text-cyan-400 text-2xl mb-3" />

                  <p className="text-sm text-gray-400">

                    Education

                  </p>

                  <h4 className="font-bold mt-2">

                    {about.education}

                  </h4>

                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-5">

                  <FaCode className="text-purple-400 text-2xl mb-3" />

                  <p className="text-sm text-gray-400">

                    Experience

                  </p>

                  <h4 className="font-bold mt-2">

                    {about.experience}

                  </h4>

                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-5">

                  <FaLocationDot className="text-blue-400 text-2xl mb-3" />

                  <p className="text-sm text-gray-400">

                    Location

                  </p>

                  <h4 className="font-bold mt-2">

                    {about.location}

                  </h4>

                </div>

                <div className="rounded-2xl bg-white/5 border border-white/10 p-5">

                  <FaEnvelope className="text-pink-400 text-2xl mb-3" />

                  <p className="text-sm text-gray-400">

                    Email

                  </p>

                  <h4 className="font-bold mt-2 text-sm break-all">

                    {about.email}

                  </h4>

                </div>

              </div>

            </div>

          </motion.div>
                    {/* ====================================================== */}
          {/* RIGHT SIDE */}
          {/* ====================================================== */}

          <motion.div
className="order-1 lg:order-2"
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
          >

            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-cyan-400">

              <FaLaptopCode />

              Software Engineer

            </div>

            <h2 className="text-4xl md:text-5xl font-black leading-tight mt-6">

              Building

              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

                {" "}Modern Web

              </span>

              <br />

              Applications

            </h2>

            <p className="text-gray-400 leading-7 lg:leading-9 text-base lg:text-lg mt-8">

              {about.bio}

            </p>

            {/* Highlights */}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10">

              {about.highlights.map((item, index) => (

                <motion.div
                  key={index}
                  whileHover={{
                    scale: 1.03,
                    x: 6,
                  }}
                  className="
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  bg-white/5
                  border
                  border-white/10
                  p-5
                  "
                >

                  <div
                    className="
                    w-12
                    h-12
                    rounded-xl
                    bg-gradient-to-br
                    from-cyan-500
                    to-blue-600
                    flex
                    items-center
                    justify-center
                    "
                  >

                    <FaCircleCheck />

                  </div>

                  <p className="text-gray-300">

                    {item}

                  </p>

                </motion.div>

              ))}

            </div>

            {/* Buttons */}

            <div className="flex flex-col sm:flex-row gap-4 mt-10">

              <button
                className="
                flex
                items-center
                gap-3
                rounded-2xl
                bg-gradient-to-r
                from-cyan-500
                to-blue-600
                px-8
                py-4
                font-semibold
                shadow-[0_0_35px_rgba(59,130,246,.45)]
                hover:scale-105
                duration-300
                "
              >

                <FaDownload />

                Download Resume

              </button>

              <button
                className="
                flex
                items-center
                gap-3
                rounded-2xl
                border
                border-white/10
                bg-white/5
                px-8
                py-4
                hover:border-cyan-400
                hover:bg-white/10
                duration-300
                "
              >

                Read Full Story

                <FaArrowRight />

              </button>

            </div>

          </motion.div>

        </div>

      </div>

    </section>

  );

}