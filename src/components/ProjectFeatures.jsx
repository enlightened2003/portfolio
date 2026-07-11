import { motion } from "framer-motion";
import {
  FaRobot,
  FaImage,
  FaHistory,
  FaLock,
  FaChartLine,
} from "react-icons/fa";

const features = [
  {
    icon: <FaRobot className="text-3xl text-violet-400" />,
    title: "AI Scam Detection",
    description:
      "Analyzes job descriptions and identifies suspicious patterns using intelligent scam detection logic.",
  },
  {
    icon: <FaImage className="text-3xl text-cyan-400" />,
    title: "OCR Image Analysis",
    description:
      "Upload job posters and automatically extract text for instant scam analysis.",
  },
  {
    icon: <FaHistory className="text-3xl text-yellow-400" />,
    title: "Analysis History",
    description:
      "View all previously analyzed job descriptions through a dedicated history page.",
  },
  {
    icon: <FaLock className="text-3xl text-green-400" />,
    title: "Secure Authentication",
    description:
      "JWT-based authentication with protected routes and personalized user accounts.",
  },
  {
    icon: <FaChartLine className="text-3xl text-indigo-400" />,
    title: "Dashboard Insights",
    description:
      "Interactive dashboard displaying analysis statistics, recent activity and risk levels.",
  },
];

function ProjectFeatures() {
  return (
    <section className="py-8">
      <div className="mb-14 text-center">
        <span className="font-semibold uppercase tracking-[4px] text-violet-400">
          Key Features
        </span>

        <h3 className="mt-4 text-4xl font-black text-white">
          What JobShield Offers
        </h3>
      </div>

      <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
            }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:border-violet-500/40 hover:shadow-2xl hover:shadow-violet-600/10"
          >
            <div className="mb-6">
              {feature.icon}
            </div>

            <h4 className="text-2xl font-bold text-white">
              {feature.title}
            </h4>

            <p className="mt-4 leading-8 text-slate-400">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ProjectFeatures;