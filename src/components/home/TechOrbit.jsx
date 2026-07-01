import { motion } from "framer-motion";

import {
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaDocker,
} from "react-icons/fa";

import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";

const techs = [
  { icon: <FaReact />, x: 0, y: -140 },
  { icon: <FaNodeJs />, x: 110, y: -95 },
  { icon: <SiMongodb />, x: 140, y: 0 },
  { icon: <SiExpress />, x: 110, y: 95 },
  { icon: <FaDocker />, x: 0, y: 140 },
  { icon: <FaGitAlt />, x: -110, y: 95 },
  { icon: <SiJavascript />, x: -140, y: 0 },
  { icon: <SiTailwindcss />, x: -110, y: -95 },
];

export default function TechOrbit() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{
        repeat: Infinity,
        duration: 35,
        ease: "linear",
      }}
      className="
        absolute
        inset-0
        hidden
        lg:flex
        items-center
        justify-center
        pointer-events-none
      "
    >
      {techs.map((item, i) => (
        <motion.div
          key={i}
          style={{
            position: "absolute",
            transform: `translate(${item.x}px, ${item.y}px)`,
          }}
          whileHover={{
            scale: 1.2,
          }}
          className="
            w-12
            h-12
            xl:w-16
            xl:h-16
            rounded-full
            bg-white/5
            border
            border-cyan-500/20
            backdrop-blur-xl
            flex
            items-center
            justify-center
            text-xl
            xl:text-3xl
            text-cyan-300
            shadow-lg
            shadow-cyan-500/20
          "
        >
          {item.icon}
        </motion.div>
      ))}
    </motion.div>
  );
}