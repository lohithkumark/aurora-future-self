import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import FutureAvatarVisual from "../components/future-self/FutureAvatarVisual";

const timeline = [
  {
    title: "Today",
    score: 84,
    description: "Current health trajectory",
    color: "text-cyan-400",
  },
  {
    title: "30 Days",
    score: 87,
    description: "Stress reduced by 10%",
    color: "text-cyan-400",
  },
  {
    title: "6 Months",
    score: 91,
    description: "Improved sleep consistency",
    color: "text-green-400",
  },
  {
    title: "2 Years",
    score: 95,
    description: "Biological age reduced by 3 years",
    color: "text-violet-400",
  },
];

const FutureTimelinePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto max-w-md px-6 py-10">
        <h1 className="text-4xl font-bold">
          Future Health Timeline
        </h1>

        <p className="mt-2 text-gray-400">
          Aurora's projection based on your current habits.
        </p>

        {/* Future Avatar */}
        <FutureAvatarVisual />

        {/* Life Expectancy Card */}
        <div
          className="
            mt-6
            rounded-3xl
            border
            border-green-500/20
            bg-gradient-to-br
            from-green-500/10
            to-cyan-500/10
            p-5
          "
        >
          <p className="text-sm text-green-400 uppercase tracking-wide">
            Longevity Projection
          </p>

          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-gray-400">
                Expected Lifespan
              </p>

              <h2 className="text-5xl font-bold text-green-400">
                88
              </h2>
            </div>

            <div>
              <p className="text-gray-400">
                Improvement
              </p>

              <h2 className="text-4xl font-bold text-cyan-400">
                +7 yrs
              </h2>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="mt-10">
          {timeline.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: index * 0.2,
              }}
              className="relative pb-12"
            >
              {index !== timeline.length - 1 && (
                <div className="absolute left-[14px] top-8 h-full w-[2px] bg-cyan-500/30" />
              )}

              <div className="flex gap-4">
                <div
                  className="
                    mt-1
                    h-7
                    w-7
                    rounded-full
                    bg-cyan-400
                    shadow-[0_0_20px_rgba(34,211,238,0.8)]
                  "
                />

                <div
                  className="
                    flex-1
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/5
                    p-5
                    backdrop-blur-xl
                  "
                >
                  <h3 className="text-xl font-bold">
                    {item.title}
                  </h3>

                  <div
                    className={`mt-2 text-5xl font-bold ${item.color}`}
                  >
                    {item.score}
                  </div>

                  <p className="mt-3 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Prediction Card */}
        <div
          className="
            mt-4
            rounded-3xl
            border
            border-cyan-500/20
            bg-gradient-to-br
            from-cyan-500/10
            to-violet-500/10
            p-5
          "
        >
          <h3 className="font-semibold">
            Aurora Prediction
          </h3>

          <p className="mt-3 text-gray-300">
            If you maintain your current habits,
            Aurora predicts a 13% improvement
            in long-term health outcomes within
            the next 24 months.
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate("/simulator")}
          className="
            mt-6
            w-full
            rounded-2xl
            bg-gradient-to-r
            from-cyan-500
            to-violet-500
            py-4
            font-semibold
            transition-all
            hover:scale-[1.02]
          "
        >
          Run What-If Simulation →
        </button>
      </div>
    </div>
  );
};

export default FutureTimelinePage;