import { motion } from "framer-motion";
import { FaChevronDown } from "react-icons/fa";

export default function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{
        opacity: 1,
        y: [0, 12, 0],
      }}
      transition={{
        delay: 2,
        duration: 2,
        repeat: Infinity,
      }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center"
    >
      <span className="text-gray-400 text-sm tracking-[4px] uppercase mb-3">
        Scroll
      </span>

      <div className="w-8 h-14 rounded-full border-2 border-cyan-400 flex justify-center">
        <motion.div
          animate={{
            y: [4, 20, 4],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="mt-2 w-2 h-2 rounded-full bg-cyan-400"
        />
      </div>

      <FaChevronDown className="mt-3 text-cyan-400" />
    </motion.div>
  );
}