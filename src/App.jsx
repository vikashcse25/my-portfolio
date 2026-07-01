import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#050816] text-white">
      {/* Background Glow */}

      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div
          className="
            absolute
            -top-40
            -left-40
            w-[320px]
            h-[320px]
            sm:w-[500px]
            sm:h-[500px]
            rounded-full
            bg-blue-600/30
            blur-[140px]
          "
        />

        <div
          className="
            absolute
            -bottom-40
            -right-40
            w-[320px]
            h-[320px]
            sm:w-[500px]
            sm:h-[500px]
            rounded-full
            bg-purple-600/30
            blur-[140px]
          "
        />
      </div>

      {/* Navbar */}

      <Navbar />

      {/* Pages */}

      <main className="pt-20 sm:pt-24">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          <Route path="/projects" element={<Projects />} />

          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      {/* Footer */}

      <Footer />
    </div>
  );
}

export default App;