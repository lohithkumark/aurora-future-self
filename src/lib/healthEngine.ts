import type { HealthProfile } from "../context/HealthContext";

export const calculateHealthScore = (
  profile: HealthProfile
) => {
  let score = 50;

  switch (profile.sleep) {
    case "Excellent":
      score += 20;
      break;
    case "Good":
      score += 15;
      break;
    case "Average":
      score += 8;
      break;
  }

  switch (profile.activity) {
    case "Athlete":
      score += 20;
      break;
    case "Active":
      score += 15;
      break;
    case "Moderate":
      score += 8;
      break;
  }

  switch (profile.hydration) {
    case "High":
      score += 10;
      break;
    case "Medium":
      score += 5;
      break;
  }

  score -= Math.floor(profile.stress / 10);

  return Math.max(
    0,
    Math.min(100, score)
  );
};