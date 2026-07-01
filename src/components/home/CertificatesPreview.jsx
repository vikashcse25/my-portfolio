import { motion } from "framer-motion";
import {
  FaCertificate,
  FaAward,
  FaCalendarAlt,
  FaArrowRight,
  FaCheckCircle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";
import certificates from "../../data/certificates";

export default function CertificatesPreview() {
  const navigate = useNavigate();

  return (
    <section className="relative py-36 overflow-hidden">

      {/* Background */}

      <div className="absolute inset-0 -z-10">

        <div className="absolute left-0 bottom-0 w-[550px] h-[550px] rounded-full bg-cyan-500/10 blur-[180px]" />

        <div className="absolute right-0 top-0 w-[600px] h-[600px] rounded-full bg-purple-500/10 blur-[180px]" />

      </div>

      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-24"
        >

          <p className="uppercase tracking-[8px] text-cyan-400 mb-5">

            Certifications

          </p>

          <h2 className="text-6xl font-black">

            Professional

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              {" "}Certificates

            </span>

          </h2>

          <p className="text-gray-400 mt-8 text-xl max-w-3xl mx-auto leading-9">

            Industry recognized certifications and courses that
            strengthened my software engineering skills.

          </p>

        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-10">

          {certificates.slice(0,3).map((item,index)=>(

            <motion.div

              key={index}

              initial={{ opacity:0, y:60 }}

              whileInView={{ opacity:1, y:0 }}

              viewport={{ once:true }}

              transition={{
                duration:.7,
                delay:index*.15
              }}

              whileHover={{
                y:-12,
                scale:1.02
              }}

              className="
              relative
              overflow-hidden
              rounded-[30px]
              border
              border-white/10
              bg-white/[0.05]
              backdrop-blur-2xl
              p-8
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

              <div className="
              w-20
              h-20
              rounded-3xl
              bg-gradient-to-r
              from-cyan-500
              to-blue-600
              flex
              items-center
              justify-center
              text-4xl
              ">

                <FaCertificate />

              </div>

              {/* Title */}

              <h3 className="text-2xl font-bold mt-8">

                {item.title}

              </h3>

              <p className="text-cyan-400 mt-3">

                {item.issuer}

              </p>

              <div className="flex items-center gap-2 mt-6 text-gray-400">

                <FaCalendarAlt />

                {item.date}

              </div>

              <p className="text-gray-300 leading-8 mt-8">

                {item.description}

              </p>

              <div className="flex items-center gap-3 mt-10">

                <FaCheckCircle className="text-green-400"/>

                <span className="text-green-400 font-semibold">

                  Verified Certificate

                </span>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom Button */}

        <motion.div

          initial={{ opacity:0 }}

          whileInView={{ opacity:1 }}

          viewport={{ once:true }}

          transition={{ delay:.4 }}

          className="flex justify-center mt-20"

        >

          <button

            onClick={()=>navigate("/certificates")}

            className="
            px-10
            py-5
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-blue-600
            font-semibold
            flex
            items-center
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