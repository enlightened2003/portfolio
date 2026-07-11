import { motion } from "framer-motion";

import ProjectHero from "../components/ProjectHero";
import ProjectFeatures from "../components/ProjectFeatures";
import ProjectGallery from "../components/ProjectGallery";
import ProjectTechStack from "../components/ProjectTechStack";
import ProjectButtons from "../components/ProjectButtons";

function FeaturedProject() {
  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-[#030712] py-32"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-32 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-violet-600/10 blur-[170px]" />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mb-24 text-center"
        >
          <span className="uppercase tracking-[4px] text-violet-400 font-semibold">
            Featured Project
          </span>

          <h2 className="mt-5 text-5xl font-black text-white">
            JobShield
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-slate-400">
            An AI-powered Job Scam Detection Platform that helps users
            identify fraudulent job postings using OCR, intelligent
            analysis and modern full stack technologies.
          </p>
        </motion.div>

        <ProjectHero />

        <div className="mt-24">
          <ProjectFeatures />
        </div>

        <div className="mt-24">
          <ProjectGallery />
        </div>

        <div className="mt-24">
          <ProjectTechStack />
        </div>

        <div className="mt-20 flex justify-center">
          <ProjectButtons />
        </div>

      </div>
    </section>
  );
}

export default FeaturedProject;