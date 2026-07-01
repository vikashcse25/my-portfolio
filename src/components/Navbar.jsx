import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    {
      name: "Home",
      path: "/",
    },
    {
      name: "About",
      path: "/about",
    },
    {
      name: "Projects",
      path: "/projects",
    },
    {
      name: "Contact",
      path: "/contact",
    },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-[999] transition-all duration-500 ${
        scrolled
          ? "bg-[#050816]/80 backdrop-blur-2xl border-b border-cyan-500/10 shadow-2xl"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto h-20 px-5 lg:px-8 flex items-center justify-between">

        {/* Logo */}

        <NavLink
          to="/"
          className="text-2xl font-black tracking-wide select-none"
        >
          <span className="text-white">Vikash</span>

          <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            .dev
          </span>
        </NavLink>

        {/* Desktop Menu */}

        <nav className="hidden lg:flex items-center gap-10">

          {links.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative font-medium transition-all duration-300 ${
                  isActive
                    ? "text-cyan-400"
                    : "text-gray-300 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.name}

                  {isActive && (
                    <motion.div
                      layoutId="navbar"
                      className="absolute left-0 -bottom-2 h-[2px] w-full rounded-full bg-cyan-400"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}

        </nav>

        {/* Resume Button */}

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noreferrer"
          className="
          hidden
          lg:flex
          items-center
          rounded-full
          px-6
          py-3
          font-semibold
          bg-gradient-to-r
          from-cyan-500
          to-blue-600
          hover:scale-105
          transition-all
          duration-300
          shadow-[0_0_30px_rgba(59,130,246,.35)]
          "
        >
          Resume
        </a>

        {/* Mobile Button */}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="
          lg:hidden
          text-white
          text-3xl
          "
        >
          {menuOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}

      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{
              opacity: 0,
              y: -30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -30,
            }}
            transition={{
              duration: .3,
            }}
            className="
            lg:hidden
            bg-[#0b1120]/95
            backdrop-blur-2xl
            border-t
            border-white/10
            "
          >
            <div className="flex flex-col py-6">

              {links.map((item) => (

                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `
                    px-8
                    py-4
                    text-lg
                    transition-all
                    ${
                      isActive
                        ? "text-cyan-400 bg-cyan-500/10"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }
                    `
                  }
                >
                  {item.name}
                </NavLink>

              ))}

              <div className="px-8 mt-5">

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="
                  w-full
                  flex
                  justify-center
                  rounded-xl
                  py-3
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  font-semibold
                  "
                >
                  Download Resume
                </a>

              </div>

            </div>
          </motion.div>

        )}

      </AnimatePresence>

    </header>
  );
}