import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTailwindcss,
  SiFastapi,
  SiPostgresql,
  SiPostman,
  SiRender,
  SiVercel,
} from "react-icons/si";

const skillGroups = [
  {
    title: "Frontend",
    skills: [
      {
        name: "React",
        icon: <FaReact className="text-cyan-400 text-2xl" />,
      },
      {
        name: "JavaScript",
        icon: <SiJavascript className="text-yellow-400 text-2xl" />,
      },
      {
        name: "HTML5",
        icon: "🌐",
      },
      {
        name: "CSS3",
        icon: "🎨",
      },
      {
        name: "Tailwind CSS",
        icon: <SiTailwindcss className="text-cyan-300 text-2xl" />,
      },
    ],
  },
  {
    title: "Backend",
    skills: [
      {
        name: "Python",
        icon: <FaPython className="text-yellow-400 text-2xl" />,
      },
      {
        name: "FastAPI",
        icon: <SiFastapi className="text-green-400 text-2xl" />,
      },
      {
        name: "SQL",
        icon: <FaDatabase className="text-indigo-400 text-2xl" />,
      },
      {
        name: "PostgreSQL",
        icon: <SiPostgresql className="text-blue-400 text-2xl" />,
      },
    ],
  },
  {
    title: "Tools",
    skills: [
      {
        name: "Git",
        icon: <FaGitAlt className="text-orange-500 text-2xl" />,
      },
      {
        name: "GitHub",
        icon: <FaGithub className="text-2xl" />,
      },
      {
        name: "VS Code",
        icon: "💻",
      },
      {
        name: "Postman",
        icon: <SiPostman className="text-orange-400 text-2xl" />,
      },
      {
        name: "Render",
        icon: <SiRender className="text-purple-400 text-2xl" />,
      },
      {
        name: "Vercel",
        icon: <SiVercel className="text-2xl" />,
      },
    ],
  },
];

function Skills() {
  return (
    <section
      id="skills"
      className="bg-[#030712] py-32"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <span className="font-semibold uppercase tracking-[4px] text-violet-400">
            Skills
          </span>

          <h2 className="mt-4 text-5xl font-black text-white">
            Technologies I Work With
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            I enjoy building scalable full-stack applications with modern
            technologies, clean architecture, and responsive user interfaces.
          </p>
        </motion.div>

        {/* Skill Cards */}
        <div className="grid gap-8 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-xl hover:shadow-violet-600/10"
            >
              <h3 className="mb-8 text-2xl font-bold text-white">
                {group.title}
              </h3>

              <div className="space-y-4">
                {group.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-4 rounded-xl bg-white/5 px-5 py-4 transition hover:bg-violet-500/10"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/5 text-xl">
                      {skill.icon}
                    </div>

                    <span className="text-slate-200 font-medium">
                      {skill.name}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;