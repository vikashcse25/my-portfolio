import { useState } from "react";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent 🚀 Backend will be connected later.");
  };

  return (
    <section className="relative min-h-screen overflow-hidden py-24">
      {/* Background */}

      <div className="absolute inset-0 -z-10">
        <div className="absolute left-0 top-0 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-cyan-500/10 blur-[170px]" />
        <div className="absolute right-0 bottom-0 w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full bg-purple-500/10 blur-[170px]" />
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[5px] sm:tracking-[8px] text-cyan-400">
            Contact
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black">
            Let's Work{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
              Together
            </span>
          </h1>

          <p className="mt-6 max-w-2xl mx-auto text-gray-400 text-base sm:text-lg leading-8">
            Feel free to contact me regarding internships, freelance
            projects, full-time opportunities or collaboration.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8"
          >
            <h2 className="text-3xl font-bold mb-8">
              Contact Information
            </h2>

            <div className="space-y-7">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400 text-xl">
                  <FaEnvelope />
                </div>

                <div>
                  <p className="text-gray-400">Email</p>
                  <p>vikashcse25@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center text-blue-400 text-xl">
                  <FaPhoneAlt />
                </div>

                <div>
                  <p className="text-gray-400">Phone</p>
                  <p>+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-purple-500/20 flex items-center justify-center text-purple-400 text-xl">
                  <FaMapMarkerAlt />
                </div>

                <div>
                  <p className="text-gray-400">Location</p>
                  <p>Assam, India</p>
                </div>
              </div>
            </div>

            <div className="flex gap-5 mt-10">
              <a
                href="https://github.com/vikashcse25"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-cyan-500 flex items-center justify-center transition-all"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com/in/vikash-kumar-6a9415417"
                target="_blank"
                rel="noreferrer"
                className="w-12 h-12 rounded-xl bg-white/10 hover:bg-blue-500 flex items-center justify-center transition-all"
              >
                <FaLinkedin />
              </a>
            </div>
          </motion.div>

          {/* Right */}

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-[28px] border border-white/10 bg-white/5 backdrop-blur-xl p-6 sm:p-8"
          >
            <div className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={form.name}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/40 p-4 outline-none focus:border-cyan-500"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/40 p-4 outline-none focus:border-cyan-500"
              />

              <textarea
                rows="6"
                name="message"
                placeholder="Your Message"
                value={form.message}
                onChange={handleChange}
                className="w-full rounded-xl border border-white/10 bg-black/40 p-4 outline-none resize-none focus:border-cyan-500"
              />

              <button
                type="submit"
                className="
                  w-full
                  py-4
                  rounded-xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-blue-600
                  font-semibold
                  flex
                  justify-center
                  items-center
                  gap-3
                  hover:scale-[1.02]
                  transition-all
                "
              >
                Send Message
                <FaPaperPlane />
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}