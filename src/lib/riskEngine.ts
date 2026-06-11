import type { HealthProfile } from "../context/HealthContext";

export const getBurnoutRisk = (
  profile: HealthProfile
) => {
  if (profile.stress >= 75) {
    return {
      label: "High",
      value: 90,
      color: "bg-red-500",
    };
  }

  if (profile.stress >= 50) {
    return {
      label: "Medium",
      value: 55,
      color: "bg-yellow-400",
    };
  }

  return {
    label: "Low",
    value: 20,
    color: "bg-green-400",
  };
};

export const getSleepRisk = (
  profile: HealthProfile
) => {
  switch (profile.sleep) {
    case "Poor":
      return {
        label: "High",
        value: 85,
        color: "bg-red-500",
      };

    case "Average":
      return {
        label: "Medium",
        value: 50,
        color: "bg-yellow-400",
      };

    default:
      return {
        label: "Low",
        value: 20,
        color: "bg-cyan-400",
      };
  }
};

export const getHydrationRisk = (
  profile: HealthProfile
) => {
  switch (profile.hydration) {
    case "Low":
      return {
        label: "High",
        value: 80,
        color: "bg-red-500",
      };

    case "Medium":
      return {
        label: "Moderate",
        value: 40,
        color: "bg-yellow-400",
      };

    default:
      return {
        label: "Minimal",
        value: 10,
        color: "bg-green-400",
      };
  }
};