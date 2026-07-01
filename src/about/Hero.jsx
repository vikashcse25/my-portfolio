import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-32">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 to-transparent blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="
            text-4xl
            sm:text-5xl
            md:text-6xl
            lg:text-7xl
            font-black
            leading-tight
          "
        >
          About{" "}
          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Me
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="
            mt-6
            sm:mt-8
            max-w-3xl
            mx-auto
            text-base
            sm:text-lg
            md:text-xl
            text-gray-400
            leading-7
            sm:leading-8
            lg:leading-9
            px-2
          "
        >
          Full Stack MERN Developer passionate about building modern web
          applications, AI-powered software, cybersecurity, and scalable
          backend systems.
        </motion.p>
      </div>
    </section>
  );
}