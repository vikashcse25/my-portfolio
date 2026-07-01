import { motion } from "framer-motion";
import {
  FaUserAstronaut,
  FaLaptopCode,
  FaFolderOpen,
  FaBriefcase,
  FaCertificate,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

export default function QuickCards() {

  const navigate = useNavigate();

  const cards = [

    {
      title: "About Me",
      desc: "Education, journey, leadership and my story.",
      icon: <FaUserAstronaut size={32} />,
      color: "from-blue-500 to-cyan-400",
      path: "/about",
    },

    {
      title: "Skills",
      desc: "Tech stack, languages & tools I work with.",
      icon: <FaLaptopCode size={32} />,
      color: "from-green-500 to-emerald-400",
      path: "/",
    },

    {
      title: "Projects",
      desc: "Explore my best development projects.",
      icon: <FaFolderOpen size={32} />,
      color: "from-purple-500 to-pink-500",
      path: "/projects",
    },

    {
      title: "Experience",
      desc: "Internships & Freelancing journey.",
      icon: <FaBriefcase size={32} />,
      color: "from-orange-500 to-yellow-400",
      path: "/",
    },

    {
      title: "Certificates",
      desc: "Courses, certifications & achievements.",
      icon: <FaCertificate size={32} />,
      color: "from-indigo-500 to-blue-400",
      path: "/",

    },

  ];

  return (

<section className="max-w-7xl mx-auto px-8 py-24">

<h2 className="text-5xl font-bold text-center mb-5">

Explore My Portfolio

</h2>

<p className="text-center text-gray-400 mb-16">

Everything you need to know about me.

</p>

<div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">

{cards.map((card,index)=>(

<motion.div

key={index}

whileHover={{
    y:-12,
    scale:1.04
}}

transition={{duration:.35}}

onClick={()=>navigate(card.path)}

className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-7 cursor-pointer group"

>

<div className={`absolute inset-0 opacity-0 group-hover:opacity-20 duration-500 bg-gradient-to-br ${card.color}`} />

<div className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br ${card.color}`}>

{card.icon}

</div>

<h3 className="text-2xl font-bold mt-8">

{card.title}

</h3>

<p className="text-gray-400 mt-4 leading-7">

{card.desc}

</p>

<div className="mt-10 text-blue-400 font-semibold">

View Details →

</div>

</motion.div>

))}

</div>

</section>

  );

}