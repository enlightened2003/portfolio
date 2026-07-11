import { motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";

function HeroContent() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
      className="mx-auto max-w-2xl text-center lg:mx-0 lg:text-left"
    >
      {/* Badge */}
      <div className="mb-6 inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-sm text-violet-300 sm:px-6 sm:py-3">
        👋 Available for Opportunities
      </div>

      {/* Heading */}
      <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
        Building
        <br />
        <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
          AI-Powered
        </span>
        <br />
        Web Experiences.
      </h1>

      {/* Intro */}
      <h2 className="mt-8 text-2xl font-bold text-white sm:text-3xl lg:mt-10 lg:text-4xl">
        Hi, I'm Gautham 👋
      </h2>

      <p className="mx-auto mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg sm:leading-9 lg:mx-0 lg:mt-6">
        MCA graduate passionate about building secure, scalable and modern web
        applications using React, FastAPI, Python and AI technologies. I enjoy
        transforming ideas into real-world products with clean UI and efficient
        backend systems.
      </p>

      {/* Button */}
      <div className="mt-10 flex justify-center lg:mt-12 lg:justify-start">
        <a
          href="#projects"
          className="inline-flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-4 text-base font-semibold text-white transition duration-300 hover:scale-105 sm:px-9 sm:py-5 sm:text-lg"
        >
          Explore Projects
          <FaArrowRight />
        </a>
      </div>
    </motion.div>
  );
}

export default HeroContent;