import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
} from "react-icons/fa";

import profile from "../../assets/picture.png";

import ScrollIndicator from "./ScrollIndicator";
import TechOrbit from "./TechOrbit";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816]">

  {/* ========= Animated Background ========= */}

  {/* Base Background */}
  <div className="absolute inset-0 bg-[#050816]" />

  {/* Blue Glow */}
  <motion.div
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.25, 0.45, 0.25],
    }}
    transition={{
      repeat: Infinity,
      duration: 8,
    }}
    className="absolute -top-32 -left-40 w-[650px] h-[650px] rounded-full bg-blue-600 blur-[180px]"
  />

  {/* Purple Glow */}
  <motion.div
    animate={{
      scale: [1.1, 0.9, 1.1],
      opacity: [0.3, 0.5, 0.3],
    }}
    transition={{
      repeat: Infinity,
      duration: 10,
    }}
    className="absolute bottom-[-180px] right-[-180px] w-[700px] h-[700px] rounded-full bg-purple-700 blur-[220px]"
  />
  {/* Floating Dots */}

{[...Array(40)].map((_, i) => (

  <motion.div

    key={i}

    animate={{
      y: [-15, 15, -15],
      opacity: [0.2, 1, 0.2],
    }}

    transition={{
      repeat: Infinity,
      duration: 4 + Math.random() * 4,
    }}

    className="absolute rounded-full bg-white"

    style={{
      width: Math.random() * 4 + 2,
      height: Math.random() * 4 + 2,
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }}

  />

))}

  {/* Cyan Glow */}
  <motion.div
    animate={{
      y: [-20, 20, -20],
    }}
    transition={{
      repeat: Infinity,
      duration: 7,
    }}
    className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[450px] h-[450px] rounded-full bg-cyan-500 blur-[170px] opacity-20"
  />
<div className="relative z-20 max-w-7xl mx-auto min-h-screen flex items-center justify-between px-8">

  {/* LEFT SIDE */}
  <div className="w-1/2">

    <div className="inline-flex px-5 py-2 rounded-full border border-blue-500 bg-blue-500/10 text-blue-300 mb-8">
      👋 Welcome To My Portfolio
    </div>

    <h2 className="text-5xl font-bold text-white">
      Hi, I'm
    </h2>

    <motion.h1
  initial={{ opacity: 0, y: 40 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-7xl lg:text-8xl font-black mt-4 bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-500 bg-clip-text text-transparent"
>
  Vikash Kumar
</motion.h1>

    <div className="text-3xl mt-8 h-12 text-white">

      <Typewriter
        words={[
          "Full Stack Developer",
          "MERN Stack Developer",
          "Cybersecurity Enthusiast",
          "Software Engineer"
        ]}
        loop={0}
        cursor
      />

    </div>

    <p className="text-gray-400 mt-8 max-w-xl leading-8 text-lg">

      Passionate about building modern web applications,
      AI powered software and secure backend systems.

    </p>
    <div className="flex gap-5 mt-10">

  <button
className="
px-9
py-4
rounded-2xl
bg-gradient-to-r
from-cyan-500
to-blue-600
font-semibold
shadow-[0_0_40px_rgba(59,130,246,.45)]
hover:scale-105
hover:shadow-[0_0_70px_rgba(59,130,246,.75)]
duration-500
"
>
Explore my work
</button>

  <button className="px-8 py-4 rounded-2xl border border-gray-600 hover:border-blue-500 hover:bg-white/5 transition duration-300">
    Download Resume
  </button>

</div>
<motion.div
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 1.2 }}
  className="
  mt-10
  w-fit
  rounded-3xl
  border
  border-white/10
  bg-white/5
  backdrop-blur-xl
  p-6
  shadow-xl
  "
>

  <div className="flex items-center gap-3">

    <span className="w-3 h-3 rounded-full bg-green-400 animate-pulse"></span>

    <h3 className="text-xl font-bold">
      Available for Work
    </h3>

  </div>

  <div className="mt-5 space-y-3 text-gray-300">

    <p>✓ Full Stack Development</p>

    <p>✓ MERN Stack Applications</p>

    <p>✓ Cybersecurity</p>

    <p>✓ Freelance Projects</p>

  </div>

</motion.div>

  </div>

  {/* RIGHT SIDE */}

<div className="w-1/2 flex justify-center items-center relative">

  {/* Glow */}
  <div className="absolute w-[650px] h-[650px] rounded-full bg-blue-500/20 blur-[170px]" />

  {/* Ring 1 */}
  <motion.div
    animate={{ rotate: 360 }}
    transition={{
      repeat: Infinity,
      duration: 35,
      ease: "linear",
    }}
    className="absolute w-[520px] h-[520px] rounded-full border border-cyan-500/20"
  />

  {/* Ring 2 */}
  <motion.div
    animate={{ rotate: -360 }}
    transition={{
      repeat: Infinity,
      duration: 28,
      ease: "linear",
    }}
    className="absolute w-[620px] h-[620px] rounded-full border border-purple-500/20"
  />

  {/* Photo */}
  <motion.img
    src={profile}
    animate={{
      y: [0, -15, 0],
      rotate: [-1, 1, -1],
    }}
    transition={{
      y: {
        repeat: Infinity,
        duration: 5,
      },
      rotate: {
        repeat: Infinity,
        duration: 6,
      },
    }}
    className="
      relative
      z-20
      h-[105vh]
      object-contain
      drop-shadow-[0_40px_120px_rgba(59,130,246,.55)]
    "
  />

  <TechOrbit /> 
  

</div>

</div>
<ScrollIndicator />
</section>
  );
}