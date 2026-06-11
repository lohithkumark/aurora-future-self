import { useHealth } from "../../context/HealthContext";
import { calculateHealthScore } from "../../lib/healthEngine";

const FutureAvatarCard = () => {
  const { profile } = useHealth();

  const score = calculateHealthScore(profile);

  const biologicalAge = Math.round(
    profile.age - ((score - 50) / 50) * 4
  );

  const futureScore = Math.min(score + 10, 100);

  const prediction =
    score >= 85
      ? "You're projected to outperform 78% of people your age if you maintain your current trajectory."
      : score >= 70
      ? "You're on a strong health trajectory with excellent long-term wellness potential."
      : score >= 60
      ? "Improving sleep consistency and activity levels could significantly improve your future health."
      : "Your future health trajectory can improve substantially with better sleep, lower stress, and consistent exercise.";

  return (
    <div
      className="
        mt-6
        rounded-3xl
        border
        border-cyan-500/20
        bg-gradient-to-br
        from-cyan-500/10
        to-violet-500/10
        p-6
      "
    >
      {/* Header */}
      <p className="text-sm font-semibold uppercase tracking-wide text-cyan-400">
        🔮 Future Self Preview
      </p>

      <h2 className="mt-2 text-4xl font-bold">
        Your Future Self
      </h2>

      <p className="mt-2 text-gray-400">
        Aurora's projection based on your current habits
      </p>

      {/* Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div
          className="
            rounded-2xl
            bg-white/5
            p-4
          "
        >
          <p className="text-sm text-gray-400">
            💚 Future Health Score
          </p>

          <p className="mt-2 text-5xl font-bold text-cyan-400">
            {futureScore}
          </p>
        </div>

        <div
          className="
            rounded-2xl
            bg-white/5
            p-4
          "
        >
          <p className="text-sm text-gray-400">
            ⚡ Biological Age
          </p>

          <p className="mt-2 text-5xl font-bold text-violet-400">
            {biologicalAge}
          </p>
        </div>
      </div>

      {/* Health Traits */}
      <div className="mt-8 space-y-3">
        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            bg-white/5
            p-3
          "
        >
          <span className="text-xl">✨</span>
          <span>Strong Sleep Quality</span>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            bg-white/5
            p-3
          "
        >
          <span className="text-xl">🧠</span>
          <span>Low Burnout Risk</span>
        </div>

        <div
          className="
            flex
            items-center
            gap-3
            rounded-xl
            bg-white/5
            p-3
          "
        >
          <span className="text-xl">🏃</span>
          <span>Healthy Lifestyle</span>
        </div>
      </div>

      {/* Prediction */}
      <div
        className="
          mt-8
          rounded-2xl
          border
          border-cyan-500/20
          bg-white/5
          p-4
        "
      >
        <h3 className="font-semibold">
          🤖 Aurora Prediction
        </h3>

        <p className="mt-3 leading-relaxed text-gray-400">
          {prediction}
        </p>
      </div>
    </div>
  );
};

export default FutureAvatarCard;