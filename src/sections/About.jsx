import { motion } from "framer-motion";
import {
  FaGraduationCap,
  FaLaptopCode,
  FaBrain,
  FaRocket,
} from "react-icons/fa";

const timeline = [
  {
    year: "2021",
    icon: <FaGraduationCap />,
    title: "Started MCA",
    description:
      "Started my MCA journey and built a strong foundation in programming, computer science, and software development.",
  },
  {
    year: "2026",
    icon: <FaLaptopCode />,
    title: "Full Stack Development",
    description:
      "Developed modern full-stack applications using React, JavaScript, Python, FastAPI, SQL, and responsive UI design.",
  },
  {
    year: "2026",
    icon: <FaBrain />,
    title: "AI Project - JobShield",
    description:
      "Built JobShield, an AI-powered platform that analyzes job postings and detects potential scams using OCR, FastAPI, React, and AI technologies.",
  },
  {
    year: "Now",
    icon: <FaRocket />,
    title: "Looking for Software Engineer Opportunities",
    description:
      "Actively seeking Software Engineer, Full Stack Developer, and Python Developer roles while continuously improving my skills and building impactful products.",
  },
];

function About() {
  return (
    <section
      id="about"
      className="relative bg-[#030712] py-32"
    >
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <span className="text-violet-400 font-semibold tracking-widest uppercase">
            About Me
          </span>

          <h2 className="mt-4 text-5xl font-black text-white">
            My Journey
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            I'm passionate about building modern, scalable web applications
            that solve real-world problems. Every project I create is an
            opportunity to improve my skills and deliver meaningful user
            experiences.
          </p>
        </motion.div>

        <div className="relative mx-auto max-w-4xl">

          {/* Vertical Line */}
          <div className="absolute left-5 top-0 h-full w-[2px] bg-violet-500/20" />

          <div className="space-y-12">

            {timeline.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="relative flex gap-8"
              >
                {/* Icon */}
                <div className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full bg-violet-600 text-white shadow-lg shadow-violet-600/30">
                  {item.icon}
                </div>

                {/* Card */}
                <div className="flex-1 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:border-violet-500/40 hover:bg-white/10">
                  <span className="text-sm font-semibold text-violet-400">
                    {item.year}
                  </span>

                  <h3 className="mt-2 text-2xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-8 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;