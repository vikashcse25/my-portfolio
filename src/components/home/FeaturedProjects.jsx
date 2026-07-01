import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
} from "react-icons/fa";



import projects from "../../data/projects";
export default function FeaturedProjects() {
  return (
    <section className="relative py-32 overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-blue-600/10 blur-[180px]" />

      <div className="relative max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .8 }}
          className="text-center mb-20"
        >

          <p className="uppercase tracking-[8px] text-blue-400 mb-5">
            Portfolio
          </p>

          <h2 className="text-6xl font-black leading-tight">

            Featured{" "}

            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">

              Projects

            </span>

          </h2>

          <p className="text-gray-400 mt-8 text-xl max-w-3xl mx-auto leading-9">

            A collection of real-world applications built with modern technologies,
            scalable architecture and premium user experience.

          </p>

        </motion.div>

        {/* Grid */}

        <div className="grid lg:grid-cols-3 gap-10">

          {projects.map((project, index) => (

            <motion.div

              key={index}

              initial={{ opacity: 0, y: 60 }}

              whileInView={{ opacity: 1, y: 0 }}

              viewport={{ once: true }}

              transition={{
                duration: .7,
                delay: index * .15,
              }}

              whileHover={{
                y: -12,
              }}

             className="
group
relative
overflow-hidden
rounded-[30px]
border
border-white/10
bg-white/[0.04]
backdrop-blur-2xl
flex
flex-col
hover:border-cyan-400/40
hover:shadow-[0_25px_80px_rgba(59,130,246,.25)]
transition-all
duration-500
"
            >
                {/* Animated Border */}

<div
  className="
  absolute
  inset-0
  rounded-[30px]
  opacity-0
  group-hover:opacity-100
  duration-700
  bg-gradient-to-r
  from-cyan-500/20
  via-blue-500/20
  to-purple-500/20
  blur-2xl
  "
/>
{/* Glass Reflection */}

<div
  className="
  absolute
  -top-40
  -left-40
  w-60
  h-[200%]
  rotate-12
  bg-white/5
  blur-xl
  opacity-0
  group-hover:opacity-100
  group-hover:translate-x-[500px]
  transition-all
  duration-1000
  "
/>
              {/* Project Image */}

<div className="relative overflow-hidden rounded-t-[30px]">

  <img
    src={project.image}
    alt={project.title}
   className="
w-full
h-56
object-cover
transition-all
duration-700
group-hover:scale-110
group-hover:brightness-110
"
  />

  {/* Gradient Overlay */}

  <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent" />

  {/* Featured Badge */}

  {project.featured && (

    <div className="absolute top-5 left-5">

      <span className="px-4 py-2 rounded-full bg-cyan-500 text-black font-bold text-sm">

        ⭐ Featured

      </span>

    </div>

  )}

</div>

<div className="p-7 flex flex-col flex-1">
  <h3 className="text-3xl font-bold">

    {project.title}

  </h3>

  <p className="text-gray-400 mt-5 leading-8">

    {project.description}

  </p>
  <div className="flex flex-wrap gap-3 mt-8">

  {(project.technologies || []).map((tech, i) => (

    <span
      key={i}
      className="
      px-4
      py-2
      rounded-full
      bg-white/10
      hover:bg-cyan-500
      hover:text-black
      transition-all
      duration-300
      cursor-default
      border
      border-white/10
      text-sm
      "
    >
      {tech}
    </span>

  ))}

</div>
<div className="flex justify-between mt-auto pt-8">

  <a

    href={project.github}

    className="
    flex
    items-center
    gap-2
    px-5
    py-3
    rounded-xl
    bg-white/5
   hover:bg-blue-600
hover:scale-105
transition-all
    duration-300
    "

  >

    <FaGithub />

    GitHub

  </a>

  <a

    href={project.live}

    className="
    flex
    items-center
    gap-2
    px-5
    py-3
    rounded-xl
    bg-gradient-to-r
    from-blue-600
    to-purple-600
    hover:scale-105
transition-all
    "

  >

    Live

    <FaExternalLinkAlt size={14} />

  </a>

</div>

</div>


            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}