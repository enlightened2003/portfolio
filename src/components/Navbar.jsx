import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className="fixed left-1/2 top-4 z-50 w-[95%] max-w-7xl -translate-x-1/2"
    >
      <div className="rounded-3xl border border-white/10 bg-[#141827]/90 backdrop-blur-xl">

        {/* Navbar */}
        <div className="flex items-center justify-between px-5 py-4 lg:px-8 lg:py-5">

          {/* Logo */}
          <a
            href="#"
            className="text-xl font-extrabold text-white lg:text-2xl"
          >
            <span className="text-violet-400">&lt;</span>
            Gautham
            <span className="text-violet-400"> /&gt;</span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-10 text-sm font-semibold text-slate-300 lg:flex">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="transition hover:text-violet-400"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* Desktop Resume */}
          <a
            href="/gauthamResume.pdf"
            download="Gautham_A_Resume.pdf"
            className="hidden rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-semibold text-white transition duration-300 hover:scale-105 lg:block"
          >
            Download Resume
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-xl border border-white/10 bg-white/5 p-2 text-white lg:hidden"
          >
            {isOpen ? (
              <HiX size={26} />
            ) : (
              <HiMenuAlt3 size={26} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="border-t border-white/10 lg:hidden"
            >
              <div className="flex flex-col p-5">

                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="rounded-xl px-4 py-4 text-slate-300 transition hover:bg-white/5 hover:text-violet-400"
                  >
                    {link.name}
                  </a>
                ))}

                <a
                  href="/gauthamResume.pdf"
                  download="Gautham_A_Resume.pdf"
                  onClick={() => setIsOpen(false)}
                  className="mt-5 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-4 text-center font-semibold text-white"
                >
                  Download Resume
                </a>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </motion.nav>
  );
}

export default Navbar;