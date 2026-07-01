import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

        {/* Logo */}
        <h1 className="text-xl font-bold">
          Vikash<span className="text-blue-500">.dev</span>
        </h1>

        {/* Center Menu */}
        <div className="flex gap-10 text-sm">

          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "text-blue-500" : "text-gray-300 hover:text-white"
            }
          >
            Home
          </NavLink>

          <NavLink to="/about" className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-gray-300 hover:text-white"
          }>
            About
          </NavLink>

          <NavLink to="/projects" className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-gray-300 hover:text-white"
          }>
            Projects
          </NavLink>

          <NavLink to="/contact" className={({ isActive }) =>
            isActive ? "text-blue-500" : "text-gray-300 hover:text-white"
          }>
            Contact
          </NavLink>

        </div>

        {/* Right empty space (for balance) */}
        <div className="w-[80px]"></div>

      </div>
    </nav>
  );
}