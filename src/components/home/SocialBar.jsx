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
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-[9999] flex flex-col gap-4">
      {social.map((item, index) => (
        <motion.a
          key={index}
          href={item.link}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.1 }}
          className="w-14 h-14 rounded-full bg-black/40 border border-cyan-500/30 backdrop-blur-xl flex items-center justify-center text-white text-2xl hover:text-cyan-400 transition-all"
        >
          {item.icon}
        </motion.a>
      ))}
    </div>
  );
}