import { useHealth } from "../../context/HealthContext";
import { calculateHealthScore } from "../../lib/healthEngine";

const AuroraPredictionCard = () => {
  const { profile } = useHealth();

  const currentScore = calculateHealthScore(profile);

  const futureScore = Math.min(currentScore + 15, 99);

  const biologicalAge =
    profile.age - Math.floor(futureScore / 20);

  const lifespan =
    75 + Math.floor(futureScore / 5);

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
      <h3 className="text-xl font-bold">
        Aurora Prediction
      </h3>

      <div className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <p className="text-gray-400">
            Future Health Score
          </p>

          <p className="mt-2 text-3xl font-bold text-cyan-400">
            {currentScore} → {futureScore}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Biological Age
          </p>

          <p className="mt-2 text-3xl font-bold text-violet-400">
            {profile.age} → {biologicalAge}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Expected Lifespan
          </p>

          <p className="mt-2 text-3xl font-bold text-green-400">
            {lifespan}
          </p>
        </div>

        <div>
          <p className="text-gray-400">
            Confidence
          </p>

          <p className="mt-2 text-3xl font-bold text-yellow-400">
            92%
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuroraPredictionCard;