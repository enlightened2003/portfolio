import { motion } from "framer-motion";
import {
  FaGithub,
  FaExternalLinkAlt,
  FaShieldAlt,
} from "react-icons/fa";

function ProjectHero() {
  return (
    <div className="grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
      {/* Left Side */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-violet-500/30 bg-violet-500/10 px-5 py-2 text-violet-300">
          <FaShieldAlt />
          AI Powered Security Platform
        </div>

        <h2 className="text-5xl font-black leading-tight text-white xl:text-6xl">
          Detect Job Scams
          <br />
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent">
            Before You Apply.
          </span>
        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-400">
          JobShield helps job seekers identify fraudulent job postings using
          OCR, intelligent analysis and a secure FastAPI backend. Users can
          paste a job description or upload a job poster to receive a detailed
          scam analysis with downloadable PDF reports.
        </p>

        {/* Stats */}
        <div className="mt-10 grid grid-cols-3 gap-5">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-violet-400">6+</h3>
            <p className="mt-2 text-sm text-slate-400">Core Features</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-violet-400">React</h3>
            <p className="mt-2 text-sm text-slate-400">Frontend</p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-xl">
            <h3 className="text-3xl font-bold text-violet-400">FastAPI</h3>
            <p className="mt-2 text-sm text-slate-400">Backend</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap gap-5">
          <a
            href="https://job-shield-sandy.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-7 py-4 font-semibold transition duration-300 hover:scale-105"
          >
            Live Demo
            <FaExternalLinkAlt />
          </a>

          <a
            href="https://github.com/enlightened2003/JobShield"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-7 py-4 font-semibold transition duration-300 hover:bg-white/10"
          >
            GitHub
            <FaGithub />
          </a>
        </div>
      </motion.div>

      {/* Right Side */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative self-start"
      >
        <div className="absolute inset-0 rounded-[40px] bg-violet-600/20 blur-[120px]" />

        <div className="relative rounded-[36px] border border-white/10 bg-slate-900/40 p-8 backdrop-blur-2xl">
          {/* Header */}
          <div className="mb-8 flex items-center justify-between">
            <span className="rounded-full bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-400">
              ● Live Project
            </span>

            <span className="text-sm text-slate-400">
              AI + OCR + FastAPI
            </span>
          </div>

          {/* Feature Cards */}
          <div className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
              <h4 className="font-semibold text-white">
                Smart Scam Detection
              </h4>

              <p className="mt-2 text-slate-400">
                AI analyzes job descriptions and highlights suspicious content.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
              <h4 className="font-semibold text-white">
                OCR Image Analysis
              </h4>

              <p className="mt-2 text-slate-400">
                Upload job posters and automatically extract text for analysis.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
              <h4 className="font-semibold text-white">
                PDF Report Generation
              </h4>

              <p className="mt-2 text-slate-400">
                Generate professional reports with scam score and detected red
                flags.
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-slate-900 p-5">
              <h4 className="font-semibold text-white">
                Authentication & Dashboard
              </h4>

              <p className="mt-2 text-slate-400">
                Secure login, history tracking and personalized dashboard.
              </p>
            </div>
          </div>

          {/* Bottom Stats */}
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <h4 className="font-bold text-violet-400">React</h4>
              <p className="mt-1 text-xs text-slate-400">Frontend</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <h4 className="font-bold text-violet-400">FastAPI</h4>
              <p className="mt-1 text-xs text-slate-400">Backend</p>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-center">
              <h4 className="font-bold text-violet-400">OCR</h4>
              <p className="mt-1 text-xs text-slate-400">AI Vision</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default ProjectHero;