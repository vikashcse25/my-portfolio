import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function SocialBar() {
  const social = [
    {
      icon: <FaGithub />,
      link: "https://github.com/vikashcse25",
    },
    {
      icon: <FaLinkedin />,
      link: "https://linkedin.com/in/vikash-kumar-6a9415417",
    },
    {
      icon: <FaEnvelope />,
      link: "mailto:vikashcse25@gmail.com",
    },
  ];

  return (
    <div
      className="
        fixed
        left-3
        md:left-5
        lg:left-6
        top-1/2
        -translate-y-1/2
        z-[9999]
        hidden
        md:flex
        flex-col
        gap-4
      "
    >
      {social.map((item, index) => (
        <motion.a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{
            scale: 1.15,
            x: 5,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className="
            w-11
            h-11
            lg:w-14
            lg:h-14
            rounded-full
            bg-black/40
            border
            border-cyan-500/30
            backdrop-blur-xl
            flex
            items-center
            justify-center
            text-white
            text-lg
            lg:text-2xl
            hover:text-cyan-400
            hover:border-cyan-400
            hover:bg-cyan-500/10
            transition-all
            duration-300
          "
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
}