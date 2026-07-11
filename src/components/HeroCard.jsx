import { motion } from "framer-motion";
import {
  FaReact,
  FaPython,
  FaDatabase,
} from "react-icons/fa";
import { SiFastapi } from "react-icons/si";

import profile from "../assets/profile.png";
import TechBadge from "./TechBadge";

function HeroCard() {
  return (
    <div className="relative flex items-center justify-center">

      {/* Background Glow */}
      <div className="absolute h-[620px] w-[620px] rounded-full bg-violet-600/20 blur-[170px]" />

      {/* Floating Tech Badges */}
      <TechBadge
        icon={<FaReact className="text-cyan-400" />}
        label="React"
        className="-left-20 top-16"
        delay={0}
      />

      <TechBadge
        icon={<FaPython className="text-yellow-400" />}
        label="Python"
        className="-left-24 bottom-32"
        delay={1}
      />

      <TechBadge
        icon={<SiFastapi className="text-green-400" />}
        label="FastAPI"
        className="-right-24 top-20"
        delay={2}
      />

      <TechBadge
        icon={<FaDatabase className="text-indigo-400" />}
        label="PostgreSQL"
        className="-right-20 bottom-24"
        delay={3}
      />

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{
          opacity: 1,
          scale: 1,
          y: [0, -8, 0],
        }}
        transition={{
          duration: 0.8,
          y: {
            repeat: Infinity,
            duration: 6,
            ease: "easeInOut",
          },
        }}
        className="
          relative
          w-[420px]
          overflow-hidden
          rounded-[38px]
          border border-white/10
          bg-white/5
          p-8
          backdrop-blur-2xl
          shadow-[0_30px_90px_rgba(139,92,246,0.28)]
        "
      >
        {/* Status */}
        <div className="absolute left-8 top-8 flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-5 py-2 backdrop-blur-xl">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-sm font-semibold text-emerald-300">
            Available for Work
          </span>
        </div>

        {/* Purple Glow Behind Image */}
        <div className="absolute left-1/2 top-40 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/25 blur-[90px]" />

        {/* Image */}
        <div className="relative flex justify-center pt-16">
          <img
            src={profile}
            alt="Gautham"
            className="
              h-[600px]
              object-contain
              drop-shadow-[0_25px_45px_rgba(0,0,0,0.55)]
            "
          />
        </div>

        {/* Divider */}
        <div className="mt-2 mb-6 h-px bg-white/10" />

        {/* Bottom */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-white">
            Gautham A
          </h3>

          <p className="mt-2 text-violet-300 font-semibold">
            Full Stack Developer
          </p>

          <p className="mt-3 text-sm leading-7 text-slate-400">
            React • Python • FastAPI • PostgreSQL
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default HeroCard;