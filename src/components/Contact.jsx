import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message sent 🚀 (backend connect later)");
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-xl bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-2xl"
      >

        <h1 className="text-3xl font-bold text-center mb-6">
          Contact <span className="text-blue-500">Me</span>
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/10 rounded-lg focus:border-blue-500 outline-none"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/10 rounded-lg focus:border-blue-500 outline-none"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            value={form.message}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/10 rounded-lg focus:border-blue-500 outline-none"
          />

          <button
            type="submit"
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg transition font-semibold"
          >
            Send Message 🚀
          </button>

        </form>

      </motion.div>

    </div>
  );
}