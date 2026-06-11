import { motion } from "framer-motion";

interface Props {
  score: number;
}

const HealthScoreRing = ({ score }: Props) => {
  const radius = 90;
  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference -
    (score / 100) * circumference;

  return (
    <div className="flex justify-center">
      <div className="relative h-56 w-56">

        <svg
          className="h-full w-full -rotate-90"
          viewBox="0 0 220 220"
        >
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="12"
            fill="transparent"
          />

          <motion.circle
            cx="110"
            cy="110"
            r={radius}
            stroke="#22d3ee"
            strokeWidth="12"
            fill="transparent"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{
              strokeDashoffset: circumference,
            }}
            animate={{
              strokeDashoffset: offset,
            }}
            transition={{
              duration: 2,
            }}
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-6xl font-bold text-cyan-400">
            {score}
          </h2>

          <p className="text-gray-400">
            Health Score
          </p>
        </div>
      </div>
    </div>
  );
};

export default HealthScoreRing;