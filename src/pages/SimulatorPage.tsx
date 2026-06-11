import { useState } from "react";
import { motion } from "framer-motion";

const SimulatorPage = () => {
  const [sleep, setSleep] = useState(6);
  const [stress, setStress] = useState(70);
  const [activity, setActivity] = useState(30);

  const projectedScore =
    Math.min(
      100,
      Math.round(
        50 +
          sleep * 3 -
          stress * 0.2 +
          activity * 0.4
      )
    );

  const biologicalAge =
    Math.max(
      18,
      Math.round(
        30 -
          (projectedScore - 50) / 3
      )
    );

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto max-w-md px-6 py-10">

        <h1 className="text-4xl font-bold">
          Future Simulator
        </h1>

        <p className="mt-2 text-gray-400">
          Explore how lifestyle changes affect
          your future health.
        </p>

        <div className="mt-10 space-y-8">

          {/* Sleep */}
          <div>
            <div className="mb-2 flex justify-between">
              <span>Sleep Hours</span>
              <span>{sleep} hrs</span>
            </div>

            <input
              type="range"
              min="4"
              max="10"
              value={sleep}
              onChange={(e) =>
                setSleep(Number(e.target.value))
              }
              className="w-full"
            />
          </div>

          {/* Stress */}
          <div>
            <div className="mb-2 flex justify-between">
              <span>Stress</span>
              <span>{stress}</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={stress}
              onChange={(e) =>
                setStress(Number(e.target.value))
              }
              className="w-full"
            />
          </div>

          {/* Activity */}
          <div>
            <div className="mb-2 flex justify-between">
              <span>Activity</span>
              <span>{activity}</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={activity}
              onChange={(e) =>
                setActivity(Number(e.target.value))
              }
              className="w-full"
            />
          </div>
        </div>

        {/* Results */}

        <motion.div
          key={projectedScore}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className="
            mt-10
            rounded-3xl
            bg-white/5
            p-6
          "
        >
          <p className="text-gray-400">
            Projected Health Score
          </p>

          <h2 className="mt-2 text-6xl font-bold text-cyan-400">
            {projectedScore}
          </h2>

          <div className="mt-6 flex justify-between">
            <div>
              <p className="text-gray-400">
                Biological Age
              </p>

              <p className="text-3xl font-bold text-violet-400">
                {biologicalAge}
              </p>
            </div>

            <div>
              <p className="text-gray-400">
                Burnout Risk
              </p>

              <p className="text-3xl font-bold text-yellow-400">
                {stress > 70
                  ? "High"
                  : stress > 40
                  ? "Medium"
                  : "Low"}
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default SimulatorPage;