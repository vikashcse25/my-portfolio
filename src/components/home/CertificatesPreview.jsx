import { motion } from "framer-motion";
import {
  FaCertificate,
  FaCalendarAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import certificates from "../../data/certificates";

export default function CertificatesPreview() {
  const navigate = useNavigate();

  return (
    <section className="relative py-20 md:py-28 lg:py-36 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-0 bottom-0 w-[260px] h-[260px] sm:w-[420px] sm:h-[420px] lg:w-[550px] lg:h-[550px] rounded-full bg-cyan-500/10 blur-[120px] lg:blur-[180px]" />

        <div className="absolute right-0 top-0 w-[280px] h-[280px] sm:w-[450px] sm:h-[450px] lg:w-[600px] lg:h-[600px] rounded-full bg-purple-500/10 blur-[120px] lg:blur-[180px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-14 md:mb-20 lg:mb-24"
        >
          <p className="uppercase tracking-[4px] sm:tracking-[8px] text-cyan-400 text-xs sm:text-sm mb-4">
            Certifications
          </p>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black leading-tight">
            Professional{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Certificates
            </span>
          </h2>

          <p className="text-gray-400 mt-6 text-base sm:text-lg lg:text-xl max-w-3xl mx-auto leading-7 sm:leading-9">
            Industry recognized certifications and courses that strengthened
            my software engineering skills.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-10">
          {certificates.slice(0, 3).map((item, index) => (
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
                scale: 1.02,
              }}
              className="
                relative
                overflow-hidden
                rounded-3xl
                border
                border-white/10
                bg-white/[0.05]
                backdrop-blur-2xl
                p-6
                sm:p-8
                group
              "
            >
              {/* Hover Glow */}

              <div
                className="
                  absolute
                  inset-0
                  opacity-0
                  group-hover:opacity-20
                  duration-500
                  bg-gradient-to-br
                  from-cyan-500
                  via-blue-500
                  to-purple-500
                "
              />

              {/* Icon */}

              <div
                className="
                  relative
                  z-10
                  w-16
                  h-16
                  sm:w-20
                  sm:h-20
                  rounded-3xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  flex
                  items-center
                  justify-center
                  text-3xl
                  sm:text-4xl
                "
              >
                <FaCertificate />
              </div>

              {/* Title */}

              <h3 className="relative z-10 text-xl sm:text-2xl font-bold mt-6 sm:mt-8 leading-snug">
                {item.title}
              </h3>

              <p className="relative z-10 text-cyan-400 mt-3 text-sm sm:text-base">
                {item.issuer}
              </p>

              <div className="relative z-10 flex items-center gap-2 mt-5 text-gray-400 text-sm">
                <FaCalendarAlt />
                {item.date}
              </div>

              <p className="relative z-10 text-gray-300 leading-7 mt-6 text-sm sm:text-base">
                {item.description}
              </p>

              <div className="relative z-10 flex items-center gap-3 mt-8">
                <FaCheckCircle className="text-green-400" />

                <span className="text-green-400 font-semibold text-sm sm:text-base">
                  Verified Certificate
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Button */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: .4 }}
          className="flex justify-center mt-14 md:mt-20"
        >
          <button
            onClick={() => navigate("/certificates")}
            className="
              w-full
              sm:w-auto
              px-7
              sm:px-10
              py-4
              sm:py-5
              rounded-2xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              font-semibold
              flex
              items-center
              justify-center
              gap-3
              hover:scale-105
              duration-300
              shadow-[0_0_40px_rgba(59,130,246,.45)]
            "
          >
            View All Certificates

            <FaArrowRight />
          </button>
        </motion.div>
      </div>
    </section>
  );
}