import { motion } from "framer-motion";

function Navbar() {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed left-1/2 top-4 z-50 w-[95%] max-w-7xl -translate-x-1/2"
    >
      <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-[#141827]/90 px-8 py-5 backdrop-blur-xl">

        {/* Logo */}
        <a
          href="#"
          className="text-2xl font-extrabold text-white"
        >
          <span className="text-violet-400">&lt;</span>
          Gautham
          <span className="text-violet-400"> /&gt;</span>
        </a>

        {/* Navigation */}
        <div className="hidden items-center gap-10 text-sm font-semibold text-slate-300 md:flex">
          <a href="#about" className="transition hover:text-violet-400">
            About
          </a>

          <a href="#skills" className="transition hover:text-violet-400">
            Skills
          </a>

          <a href="#projects" className="transition hover:text-violet-400">
            Projects
          </a>

          <a href="#experience" className="transition hover:text-violet-400">
            Experience
          </a>

          <a href="#contact" className="transition hover:text-violet-400">
            Contact
          </a>
        </div>

        {/* Resume Button */}
        <a
          href="/gauthamResume.pdf"
          download="Gautham_A_Resume.pdf"
          className="rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105"
        >
          Download Resume
        </a>

      </div>
    </motion.nav>
  );
}

export default Navbar;