import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCheckCircle,
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";

import {
  SiFastapi,
  SiTailwindcss,
  SiPostgresql,
  SiVercel,
  SiRender,
} from "react-icons/si";

function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#030712] py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-40 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[180px]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <span className="font-semibold uppercase tracking-[5px] text-violet-400">
            Experience
          </span>

          <h2 className="mt-4 text-5xl font-black text-white">
            Building Real-World Software
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            Practical full-stack development experience gained by designing,
            developing and deploying production-ready web applications.
          </p>
        </motion.div>

        {/* Experience Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >
          <div className="flex flex-col justify-between gap-8 lg:flex-row">
            {/* Left */}
            <div className="lg:w-1/3">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-600/20">
                <FaBriefcase className="text-3xl text-violet-400" />
              </div>

              <p className="text-violet-400 font-semibold">
                2026 — Present
              </p>

              <h3 className="mt-3 text-3xl font-bold text-white">
                Software Developer Projects
              </h3>

              <p className="mt-4 leading-8 text-slate-400">
                Designing and building modern full-stack applications using
                React, FastAPI, Python and PostgreSQL while focusing on clean UI,
                security and deployment.
              </p>
            </div>

            {/* Right */}
            <div className="flex-1">
              <div className="space-y-5">

                {[
                  "Built JobShield, a full-stack job scam detection platform.",
                  "Developed secure authentication using JWT and FastAPI.",
                  "Integrated OCR.Space API for image-based text extraction.",
                  "Designed responsive interfaces using React and Tailwind CSS.",
                  "Used PostgreSQL with SQLAlchemy for persistent data storage.",
                  "Deployed frontend on Vercel and backend on Render.",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-4 rounded-2xl border border-white/10 bg-[#111827] p-5"
                  >
                    <FaCheckCircle className="mt-1 text-violet-400" />

                    <p className="leading-7 text-slate-300">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              {/* Technologies */}
              <div className="mt-10">
                <h4 className="mb-5 text-xl font-semibold text-white">
                  Core Technologies
                </h4>

                <div className="flex flex-wrap gap-4">

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <FaReact className="text-cyan-400" />
                    React
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <FaPython className="text-yellow-400" />
                    Python
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <SiFastapi className="text-green-400" />
                    FastAPI
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <FaDatabase className="text-emerald-400" />
                    SQLAlchemy
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <SiPostgresql className="text-sky-500" />
                    PostgreSQL
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <SiTailwindcss className="text-cyan-400" />
                    Tailwind CSS
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <SiVercel />
                    Vercel
                  </div>

                  <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3">
                    <SiRender />
                    Render
                  </div>

                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Experience;