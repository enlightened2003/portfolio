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
      <div className="absolute h-[380px] w-[380px] rounded-full bg-violet-600/20 blur-[120px] md:h-[500px] md:w-[500px] lg:h-[620px] lg:w-[620px] lg:blur-[170px]" />

      {/* Floating Tech Badges */}
      <TechBadge
        icon={<FaReact className="text-cyan-400" />}
        label="React"
        className="-left-2 top-8 md:-left-10 md:top-12 lg:-left-20 lg:top-16"
        delay={0}
      />

      <TechBadge
        icon={<FaPython className="text-yellow-400" />}
        label="Python"
        className="-left-2 bottom-20 md:-left-12 md:bottom-24 lg:-left-24 lg:bottom-32"
        delay={1}
      />

      <TechBadge
        icon={<SiFastapi className="text-green-400" />}
        label="FastAPI"
        className="-right-2 top-10 md:-right-10 md:top-14 lg:-right-24 lg:top-20"
        delay={2}
      />

      <TechBadge
        icon={<FaDatabase className="text-indigo-400" />}
        label="PostgreSQL"
        className="-right-2 bottom-20 md:-right-10 md:bottom-24 lg:-right-20 lg:bottom-24"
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
          w-[320px]
          sm:w-[360px]
          md:w-[390px]
          lg:w-[420px]
          overflow-hidden
          rounded-[32px]
          lg:rounded-[38px]
          border border-white/10
          bg-white/5
          p-5
          sm:p-6
          lg:p-8
          backdrop-blur-2xl
          shadow-[0_30px_90px_rgba(139,92,246,0.28)]
        "
      >
        {/* Status */}
        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 backdrop-blur-xl lg:left-8 lg:top-8 lg:px-5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />

          <span className="text-xs font-semibold text-emerald-300 sm:text-sm">
            Available for Work
          </span>
        </div>

        {/* Purple Glow */}
        <div className="absolute left-1/2 top-28 h-52 w-52 -translate-x-1/2 rounded-full bg-violet-600/25 blur-[70px] md:h-64 md:w-64 lg:top-40 lg:h-72 lg:w-72 lg:blur-[90px]" />

        {/* Image */}
        <div className="relative flex justify-center pt-12 lg:pt-16">
          <img
            src={profile}
            alt="Gautham"
            className="
              h-[380px]
              sm:h-[430px]
              md:h-[500px]
              lg:h-[600px]
              object-contain
              drop-shadow-[0_25px_45px_rgba(0,0,0,0.55)]
            "
          />
        </div>

        {/* Divider */}
        <div className="my-5 h-px bg-white/10" />

        {/* Bottom */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white lg:text-3xl">
            Gautham A
          </h3>

          <p className="mt-2 text-sm font-semibold text-violet-300 lg:text-base">
            Full Stack Developer
          </p>

          <p className="mt-3 text-xs leading-6 text-slate-400 sm:text-sm sm:leading-7">
            React • Python • FastAPI • PostgreSQL
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default HeroCard;