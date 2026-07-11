import { motion } from "framer-motion";

import dashboard from "../assets/jobshield-dashboard.png";
import history from "../assets/jobshield-analysis.png";

const images = [
  {
    image: dashboard,
    title: "Dashboard",
    description:
      "Interactive dashboard displaying scan statistics, risk breakdown and recent analyses.",
  },
  {
    image: history,
    title: "Analysis History",
    description:
      "View previously analyzed job postings along with their detected risk levels and scan history.",
  },
];

function ProjectGallery() {
  return (
    <section>
      <div className="mb-14 text-center">
        <span className="font-semibold uppercase tracking-[4px] text-violet-400">
          Gallery
        </span>

        <h3 className="mt-4 text-4xl font-black text-white">
          Application Preview
        </h3>
      </div>

      <div className="grid gap-10 lg:grid-cols-2">
        {images.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            whileHover={{
              y: -8,
              scale: 1.02,
            }}
            className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl"
          >
            <div className="overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full transition duration-500 hover:scale-105"
              />
            </div>

            <div className="p-6">
              <h4 className="text-2xl font-bold text-white">
                {item.title}
              </h4>

              <p className="mt-3 leading-7 text-slate-400">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default ProjectGallery;