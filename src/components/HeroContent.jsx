import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="max-w-2xl"
    >
      {/* Badge */}
      <div className="mb-8 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-6 py-3 text-violet-300">
        👋 Available for Opportunities
      </div>

      {/* Heading */}
      <h1 className="text-6xl font-black leading-tight text-white lg:text-7xl">
        Building
        <br />
        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
          AI-Powered
        </span>
        <br />
        Web Experiences.
      </h1>

      {/* Intro */}
      <h2 className="mt-10 text-4xl font-bold text-white">
        Hi, I'm Gautham 👋
      </h2>

      <p className="mt-6 max-w-xl text-lg leading-9 text-slate-400">
        MCA graduate passionate about building secure, scalable and modern web
        applications using React, FastAPI, Python and AI technologies. I enjoy
        transforming ideas into real-world products with clean UI and efficient
        backend systems.
      </p>

      {/* Button */}
      <div className="mt-12">
        <a
          href="#projects"
          className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-9 py-5 text-lg font-semibold text-white transition duration-300 hover:scale-105"
        >
          Explore Projects
          <FaArrowRight />
        </a>
      </div>
    </motion.div>
  );
}

export default HeroContent;