import { motion } from "framer-motion";

const projects = [
  {
    title: "AI Resume Analyzer",
    desc: "AI-powered tool that analyzes resumes and gives improvement suggestions.",
    tech: "React, Node, OpenAI",
  },
  {
    title: "University Management System",
    desc: "MERN stack system for managing students, exams, and results.",
    tech: "MongoDB, Express, React, Node",
  },
  {
    title: "Portfolio Builder",
    desc: "Dynamic portfolio generator with modern UI templates.",
    tech: "React, Tailwind, AI",
  },
];

export default function Projects() {
  return (
    <div className="min-h-screen px-6 py-20">

      <h1 className="text-4xl font-bold text-center mb-12">
        My <span className="text-blue-500">Projects</span>
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        {projects.map((p, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl hover:border-blue-500 transition"
          >
            <h2 className="text-xl font-semibold mb-2">{p.title}</h2>
            <p className="text-gray-400 text-sm mb-4">{p.desc}</p>
            <span className="text-xs text-blue-400">{p.tech}</span>

            <div className="mt-4 flex gap-3">
              <button className="px-3 py-1 text-xs bg-blue-600 rounded-lg">
                Live
              </button>
              <button className="px-3 py-1 text-xs border border-white/20 rounded-lg">
                GitHub
              </button>
            </div>
          </motion.div>
        ))}

      </div>

    </div>
  );
}