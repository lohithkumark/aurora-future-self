import {
  createContext,
  useContext,
  useState,
} from "react";

import type { ReactNode } from "react";

export interface HealthProfile {
  age: number;
  sleep: string;
  stress: number;
  activity: string;
  hydration: string;
}

interface HealthContextType {
  profile: HealthProfile;
  setProfile: React.Dispatch<
    React.SetStateAction<HealthProfile>
  >;
}

const HealthContext =
  createContext<HealthContextType | null>(null);

export const HealthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [profile, setProfile] =
    useState<HealthProfile>({
      age: 25,
      sleep: "",
      stress: 50,
      activity: "",
      hydration: "",
    });

  return (
    <HealthContext.Provider
      value={{
        profile,
        setProfile,
      }}
    >
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => {
  const context = useContext(HealthContext);

  if (!context) {
    throw new Error(
      "useHealth must be used inside HealthProvider"
    );
  }

  return context;
};