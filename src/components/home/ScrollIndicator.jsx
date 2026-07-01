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
      className="
        absolute
        bottom-4
        sm:bottom-6
        lg:bottom-8
        left-1/2
        -translate-x-1/2
        z-30
        flex
        flex-col
        items-center
      "
    >
      {/* Text */}

      <span
        className="
          text-gray-400
          text-[10px]
          sm:text-xs
          lg:text-sm
          tracking-[3px]
          sm:tracking-[4px]
          uppercase
          mb-2
          sm:mb-3
        "
      >
        Scroll
      </span>

      {/* Mouse */}

      <div
        className="
          w-7
          h-11
          sm:w-8
          sm:h-14
          rounded-full
          border-2
          border-cyan-400
          flex
          justify-center
        "
      >
        <motion.div
          animate={{
            y: [4, 18, 4],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.5,
          }}
          className="
            mt-2
            w-1.5
            h-1.5
            sm:w-2
            sm:h-2
            rounded-full
            bg-cyan-400
          "
        />
      </div>

      {/* Arrow */}

      <FaChevronDown className="mt-2 sm:mt-3 text-cyan-400 text-sm sm:text-base" />
    </motion.div>
  );
}