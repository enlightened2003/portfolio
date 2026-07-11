import { motion } from "framer-motion";

function TechBadge({
  icon,
  label,
  className = "",
  delay = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
      }}
      transition={{
        duration: 5,
        repeat: Infinity,
        delay,
        ease: "easeInOut",
      }}
      className={`absolute ${className}`}
    >
      <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-xl shadow-lg shadow-black/20">
        <span className="text-xl">{icon}</span>

        <span className="text-sm font-medium text-gray-200">
          {label}
        </span>
      </div>
    </motion.div>
  );
}

export default TechBadge;