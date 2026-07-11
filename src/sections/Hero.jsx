import { motion } from "framer-motion";
import HeroContent from "../components/HeroContent";
import HeroCard from "../components/HeroCard";

function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center bg-[#030712]">
      {/* Background Gradient */}
      <div className="absolute inset-0 overflow-hidden">

        {/* Purple Glow */}
        <div className="absolute -top-40 -left-32 h-[500px] w-[500px] rounded-full bg-violet-700/20 blur-[150px]" />

        {/* Blue Glow */}
        <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-cyan-500/10 blur-[150px]" />

        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
            backgroundSize: "70px 70px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-24 px-6 py-28 lg:flex-row">

        {/* Left */}
        <HeroContent />

        {/* Right */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >
          <HeroCard />
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center text-slate-400">
          <span className="text-sm tracking-widest uppercase">
            Scroll
          </span>

          <div className="mt-3 h-10 w-6 rounded-full border border-slate-500 flex justify-center">
            <div className="mt-2 h-2 w-2 rounded-full bg-violet-400" />
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;