import { useNavigate } from "react-router-dom";
import FutureSelfCard from "../components/future-self/FutureSelfCard";
import FutureAvatarCard from "../components/future-self/FutureAvatarCard";
import HealthScoreRing from "../components/dashboard/HealthScoreRing";
import AuroraPredictionCard from "../components/dashboard/AuroraPredictionCard";

import { useHealth } from "../context/HealthContext";
import { calculateHealthScore } from "../lib/healthEngine";

import {
  getBurnoutRisk,
  getSleepRisk,
  getHydrationRisk,
} from "../lib/riskEngine";

const DashboardPage = () => {
  const navigate = useNavigate();

  const { profile } = useHealth();

  const score = calculateHealthScore(profile);

  const burnoutRisk = getBurnoutRisk(profile);
  const sleepRisk = getSleepRisk(profile);
  const hydrationRisk = getHydrationRisk(profile);

  const getMission = () => {
    if (score < 60) {
      return {
        title: "Sleep before 10:30 PM",
        description:
          "Improving sleep consistency could significantly increase your future health score.",
      };
    }

    if (score < 80) {
      return {
        title: "Drink 3L water today",
        description:
          "Better hydration improves recovery, focus and future wellness.",
      };
    }

    return {
      title: "Complete 30 min exercise",
      description:
        "Maintaining activity helps preserve your excellent trajectory.",
    };
  };

  const mission = getMission();

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto max-w-md px-6 py-10">

        {/* Header */}
        <h1 className="text-4xl font-bold tracking-tight">
          Future Health Score
        </h1>

        {/* Future Avatar */}
        <FutureAvatarCard />

        {/* Health Score */}
        <div
          className="
            mt-6
            rounded-3xl
            border
            border-cyan-500/20
            bg-white/5
            p-6
          "
        >
          <div className="text-center">
            <HealthScoreRing score={score} />

            <p className="mt-4 text-gray-400">
              {score >= 80
                ? "Excellent trajectory"
                : score >= 60
                ? "Good trajectory"
                : "Needs improvement"}
            </p>
          </div>
        </div>

        {/* Aurora Prediction */}
        <AuroraPredictionCard />

        {/* Future Self Preview */}
        <FutureSelfCard />

        {/* Aurora Insight */}
        <div
          className="
            mt-6
            rounded-3xl
            bg-white/5
            p-5
          "
        >
          <h3 className="text-lg font-semibold">
            Aurora Insight
          </h3>

          <p className="mt-3 leading-relaxed text-gray-400">
            Based on your profile, improving sleep quality,
            reducing stress and maintaining physical activity
            will provide the biggest long-term health gains.
          </p>
        </div>

        {/* Risk Radar */}
        <div
          className="
            mt-6
            rounded-3xl
            bg-white/5
            p-5
          "
        >
          <h3 className="text-lg font-semibold">
            Risk Radar
          </h3>

          <div className="mt-4 space-y-5">

            {/* Burnout */}
            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-gray-400">
                  Burnout Risk
                </span>

                <span className="font-medium">
                  {burnoutRisk.label}
                </span>
              </div>

              <div className="h-2 rounded-full bg-white/10">
                <div
                  className={`h-2 rounded-full ${burnoutRisk.color}`}
                  style={{
                    width: `${burnoutRisk.value}%`,
                  }}
                />
              </div>
            </div>

            {/* Sleep */}
            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-gray-400">
                  Sleep Risk
                </span>

                <span className="font-medium">
                  {sleepRisk.label}
                </span>
              </div>

              <div className="h-2 rounded-full bg-white/10">
                <div
                  className={`h-2 rounded-full ${sleepRisk.color}`}
                  style={{
                    width: `${sleepRisk.value}%`,
                  }}
                />
              </div>
            </div>

            {/* Hydration */}
            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-gray-400">
                  Hydration Risk
                </span>

                <span className="font-medium">
                  {hydrationRisk.label}
                </span>
              </div>

              <div className="h-2 rounded-full bg-white/10">
                <div
                  className={`h-2 rounded-full ${hydrationRisk.color}`}
                  style={{
                    width: `${hydrationRisk.value}%`,
                  }}
                />
              </div>
            </div>

          </div>
        </div>

        {/* Today's Mission */}
        <div
          className="
            mt-6
            rounded-3xl
            bg-white/5
            p-5
          "
        >
          <h3 className="text-lg font-semibold">
            Today's Mission
          </h3>

          <p className="mt-3 text-cyan-400">
            {mission.title}
          </p>

          <p className="mt-2 text-sm text-gray-400">
            {mission.description}
          </p>
        </div>

        {/* Future Timeline */}
        <button
          onClick={() => navigate("/future")}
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
          View Future Timeline →
        </button>

        {/* Simulator */}
        <button
          onClick={() => navigate("/simulator")}
          className="
            mt-4
            w-full
            rounded-2xl
            border
            border-violet-500/30
            py-4
            font-semibold
            transition-all
            hover:bg-violet-500/10
          "
        >
          Launch Future Simulator →
        </button>

        {/* AI Companion */}
        <button
          onClick={() => navigate("/companion")}
          className="
            mt-4
            w-full
            rounded-2xl
            border
            border-cyan-500/30
            py-4
            font-semibold
            transition-all
            hover:bg-cyan-500/10
          "
        >
          Talk To Aurora AI →
        </button>

      </div>
    </div>
  );
};

export default DashboardPage;