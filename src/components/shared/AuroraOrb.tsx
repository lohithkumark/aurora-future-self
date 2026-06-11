import { motion } from "framer-motion";

const AuroraOrb = () => {
  return (
    <div className="relative flex items-center justify-center">
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute h-64 w-64 rounded-full bg-cyan-500/20 blur-3xl"
      />

      <motion.div
        animate={{
          scale: [1, 1.05, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
          h-40
          w-40
          rounded-full
          bg-gradient-to-br
          from-cyan-400
          via-violet-500
          to-pink-500
          shadow-[0_0_80px_rgba(34,211,238,0.5)]
        "
      />
    </div>
  );
};

export default AuroraOrb;