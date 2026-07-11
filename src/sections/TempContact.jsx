import { motion } from "framer-motion";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="py-32 bg-[#030712]"
    >
      <div className="mx-auto max-w-5xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="uppercase tracking-[4px] text-violet-400 font-semibold">
            Contact
          </span>

          <h2 className="mt-4 text-5xl font-black text-white">
            Let's Build Something Together
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 leading-8">
            I'm currently looking for Software Engineer, Python Developer and
            Full Stack Developer opportunities. Feel free to reach out.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-5">

            <a
              href="mailto:gauthamnarendranathofficial@gmail.com"
              className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-semibold text-white hover:scale-105 transition"
            >
              <FaEnvelope />
              Email Me
            </a>

            <a
              href="https://github.com/enlightened2003"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white hover:bg-white/10 transition"
            >
              <FaGithub />
              GitHub
            </a>

           <a
  href="https://linkedin.com/in/gautham-a-6222801bb"
  target="_blank"
  rel="noreferrer"
  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-8 py-4 font-semibold text-white hover:bg-white/10 transition"
>
  <FaLinkedin />
  LinkedIn
</a>

          </div>
        </motion.div>

      </div>
    </section>
  );
}

export default Contact;