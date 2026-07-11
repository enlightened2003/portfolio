import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function ProjectButtons() {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      <a
        href="https://job-shield-sandy.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-600 to-indigo-600 px-8 py-4 font-semibold transition hover:scale-105"
      >
        Live Demo
        <FaExternalLinkAlt />
      </a>

      <a
        href="https://github.com/enlightened2003/JobShield"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-8 py-4 font-semibold transition hover:bg-white/10"
      >
        GitHub
        <FaGithub />
      </a>
    </div>
  );
}

export default ProjectButtons;