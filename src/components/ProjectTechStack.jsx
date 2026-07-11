import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaDatabase,
  FaServer,
  FaShieldAlt,
} from "react-icons/fa";

import {
  SiVite,
  SiTailwindcss,
  SiFramer,
  SiFastapi,
  SiSqlalchemy,
  SiPostgresql,
  SiRender,
  SiVercel,
} from "react-icons/si";

const categories = [
  {
    title: "Frontend",
    icon: <FaReact className="text-3xl text-cyan-400" />,
    tech: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    icons: [
      <FaReact className="text-cyan-400" />,
      <SiVite className="text-yellow-400" />,
      <SiTailwindcss className="text-sky-400" />,
      <SiFramer className="text-pink-400" />,
    ],
  },
  {
    title: "Backend",
    icon: <FaServer className="text-3xl text-violet-400" />,
    tech: ["Python", "FastAPI", "SQLAlchemy", "JWT Authentication"],
    icons: [
      <FaPython className="text-yellow-400" />,
      <SiFastapi className="text-emerald-400" />,
      <SiSqlalchemy className="text-red-400" />,
      <FaShieldAlt className="text-violet-400" />,
    ],
  },
  {
    title: "Database",
    icon: <FaDatabase className="text-3xl text-emerald-400" />,
    tech: ["PostgreSQL"],
    icons: [<SiPostgresql className="text-sky-500" />],
  },
  {
    title: "Deployment & AI",
    icon: <FaShieldAlt className="text-3xl text-orange-400" />,
    tech: [
      "OCR.Space API",
      "Scam Detection",
      "Render",
      "Vercel",
    ],
    icons: [
      <span className="text-xl">👁️</span>,
      <FaShieldAlt className="text-violet-400" />,
      <SiRender className="text-white" />,
      <SiVercel className="text-white" />,
    ],
  },
];

function ProjectTechStack() {
  return (
    <section>
      <div className="mb-16 text-center">
        <span className="font-semibold uppercase tracking-[5px] text-violet-400">
          Tech Stack
        </span>

        <h3 className="mt-4 text-4xl font-black text-white">
          Technologies Used
        </h3>

        <p className="mx-auto mt-5 max-w-2xl text-slate-400">
          JobShield is built using a modern full-stack architecture focused on
          performance, security and scalability.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {categories.map((category, index) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
            whileHover={{ y: -8 }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-600/10"
          >
            <div className="mb-8 flex items-center gap-4">
              {category.icon}

              <h4 className="text-2xl font-bold text-white">
                {category.title}
              </h4>
            </div>

            <div className="space-y-4">
              {category.tech.map((item, i) => (
                <div
                  key={item}
                  className="flex items-center gap-4 rounded-xl border border-white/5 bg-[#111827] px-5 py-4"
                >
                  <div className="text-2xl">{category.icons[i]}</div>

                  <span className="text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ProjectTechStack;