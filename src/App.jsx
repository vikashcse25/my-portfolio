import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
function App() {
  return (
    <div className="min-h-screen text-white relative overflow-hidden">

      {/* background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[-150px] left-[-150px] w-[400px] h-[400px] bg-blue-600 blur-[150px] opacity-30"></div>
        <div className="absolute bottom-[-150px] right-[-150px] w-[400px] h-[400px] bg-purple-600 blur-[150px] opacity-30"></div>
      </div>

      <Navbar />

      <div className="pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>

      <Footer />

    </div>
  );
}

export default App;