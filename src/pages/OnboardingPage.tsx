import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import AuroraOrb from "../components/shared/AuroraOrb";
import { useHealth } from "../context/HealthContext";

const OnboardingPage = () => {
  const [step, setStep] = useState(0);

 const { profile, setProfile } = useHealth();

  const navigate = useNavigate();

  const next = () => setStep((prev) => prev + 1);

  useEffect(() => {
    if (step === 6) {
      const timer = setTimeout(() => {
        navigate("/dashboard");
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [step, navigate]);

  return (
    <div className="min-h-screen bg-[#050816] text-white">
      <div className="mx-auto flex min-h-screen max-w-md items-center justify-center px-6">
        <AnimatePresence mode="wait">
          {/* Welcome */}
          {step === 0 && (
            <motion.div
              key="welcome"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full text-center"
            >
              <AuroraOrb />

              <h1 className="mt-10 text-5xl font-bold">
                Aurora
              </h1>

              <p className="mt-4 text-gray-400">
                Your AI-powered future health companion
              </p>

              <button
                onClick={next}
                className="
                  mt-10
                  w-full
                  rounded-2xl
                  bg-gradient-to-r
                  from-cyan-500
                  to-violet-500
                  py-3
                  font-medium
                "
              >
                Start Health Journey
              </button>
            </motion.div>
          )}

          {/* Age */}
          {step === 1 && (
            <motion.div
              key="age"
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              exit={{ x: -100 }}
              className="w-full"
            >
              <h2 className="mb-2 text-3xl font-bold">
                How old are you?
              </h2>

              <p className="mb-8 text-gray-400">
                Aurora uses this to personalize predictions.
              </p>

              <input
                type="number"
                value={profile.age}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    age: Number(e.target.value),
                  })
                }
                className="
                  w-full
                  rounded-xl
                  bg-white/10
                  p-4
                  text-white
                  outline-none
                "
              />

              <button
                onClick={() => setStep(2)}
                className="
                  mt-6
                  w-full
                  rounded-xl
                  bg-cyan-500
                  py-3
                  font-medium
                "
              >
                Continue
              </button>
            </motion.div>
          )}

          {/* Sleep */}
          {step === 2 && (
            <motion.div
              key="sleep"
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              exit={{ x: -100 }}
              className="w-full"
            >
              <h2 className="mb-2 text-3xl font-bold">
                How well do you sleep?
              </h2>

              <p className="mb-8 text-gray-400">
                This helps Aurora understand your recovery patterns.
              </p>

              <div className="space-y-4">
                {["Poor", "Average", "Good", "Excellent"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setProfile({
                        ...profile,
                        sleep: item,
                      });

                      setStep(3);
                    }}
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/5
                      p-5
                      text-left
                      transition-all
                      hover:border-cyan-500
                      hover:bg-white/10
                    "
                  >
                    <div>
                      <div className="text-lg font-semibold">
                        {item}
                      </div>

                      <div className="mt-1 text-sm text-gray-400">
                        {item === "Poor" &&
                          "Less than 5 hours of sleep"}

                        {item === "Average" &&
                          "Around 6 hours of sleep"}

                        {item === "Good" &&
                          "7–8 hours most nights"}

                        {item === "Excellent" &&
                          "Consistent high-quality sleep"}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Stress */}
          {step === 3 && (
            <motion.div
              key="stress"
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              exit={{ x: -100 }}
              className="w-full"
            >
              <h2 className="mb-2 text-3xl font-bold">
                How stressed do you feel?
              </h2>

              <p className="mb-8 text-gray-400">
                Aurora uses stress patterns to predict burnout risk.
              </p>

              <div className="mb-8">
                <div className="mb-3 flex justify-between text-sm text-gray-400">
                  <span>Calm</span>
                  <span>{profile.stress}</span>
                  <span>Overwhelmed</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="100"
                  value={profile.stress}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      stress: Number(e.target.value),
                    })
                  }
                  className="w-full"
                />
              </div>

              <button
                onClick={() => setStep(4)}
                className="
                  w-full
                  rounded-xl
                  bg-cyan-500
                  py-3
                  font-medium
                "
              >
                Continue
              </button>
            </motion.div>
          )}

          {/* Activity */}
          {step === 4 && (
            <motion.div
              key="activity"
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              exit={{ x: -100 }}
              className="w-full"
            >
              <h2 className="mb-2 text-3xl font-bold">
                How active are you?
              </h2>

              <p className="mb-8 text-gray-400">
                Physical activity strongly impacts future health outcomes.
              </p>

              <div className="space-y-4">
                {[
                  "Sedentary",
                  "Moderate",
                  "Active",
                  "Athlete",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setProfile({
                        ...profile,
                        activity: item,
                      });

                      setStep(5);
                    }}
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/5
                      p-5
                      text-left
                      hover:border-cyan-500
                    "
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Hydration */}
          {step === 5 && (
            <motion.div
              key="hydration"
              initial={{ x: 100 }}
              animate={{ x: 0 }}
              exit={{ x: -100 }}
              className="w-full"
            >
              <h2 className="mb-2 text-3xl font-bold">
                How much water do you drink?
              </h2>

              <p className="mb-8 text-gray-400">
                Hydration affects recovery, energy and focus.
              </p>

              <div className="space-y-4">
                {["Low", "Medium", "High"].map((item) => (
                  <button
                    key={item}
                    onClick={() => {
                      setProfile({
                        ...profile,
                        hydration: item,
                      });

                      setStep(6);
                    }}
                    className="
                      w-full
                      rounded-2xl
                      border
                      border-white/10
                      bg-white/5
                      p-5
                      text-left
                      hover:border-cyan-500
                    "
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* AI Analysis */}
          {step === 6 && (
            <motion.div
              key="analysis"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full text-center"
            >
              <AuroraOrb />

              <h2 className="mt-10 text-3xl font-bold">
                Building Your Future Health Model
              </h2>

              <p className="mt-4 text-gray-400">
                Analyzing sleep patterns...
              </p>

              <p className="mt-2 text-gray-400">
                Evaluating stress indicators...
              </p>

              <p className="mt-2 text-gray-400">
                Generating health trajectory...
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default OnboardingPage;