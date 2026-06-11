import { motion } from "framer-motion";

const FutureSelfCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      className="
        mt-6
        overflow-hidden
        rounded-3xl
        bg-gradient-to-br
        from-cyan-500/20
        to-violet-500/20
        p-6
        border
        border-cyan-500/20
      "
    >
      <p className="text-sm text-cyan-400">
        FUTURE SELF PREVIEW
      </p>

      <h2 className="mt-2 text-2xl font-bold">
        You in 2 Years
      </h2>

      <div className="mt-6 flex justify-between">
        <div>
          <p className="text-gray-400">
            Health Score
          </p>

          <h3 className="text-4xl font-bold text-cyan-400">
            95
          </h3>
        </div>

        <div>
          <p className="text-gray-400">
            Biological Age
          </p>

          <h3 className="text-4xl font-bold text-violet-400">
            22
          </h3>
        </div>
      </div>
    </motion.div>
  );
};

export default FutureSelfCard;