import { BrowserRouter, Routes, Route } from "react-router-dom";

import LoginPage from "./pages/LoginPage";
import OnboardingPage from "./pages/OnboardingPage";
import DashboardPage from "./pages/DashboardPage";
import FutureTimelinePage from "./pages/FutureTimelinePage";
import SimulatorPage from "./pages/SimulatorPage";
import CompanionPage from "./pages/CompanionPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login */}
        <Route
          path="/"
          element={<LoginPage />}
        />

        {/* Onboarding */}
        <Route
          path="/onboarding"
          element={<OnboardingPage />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={<DashboardPage />}
        />

        {/* Timeline */}
        <Route
          path="/future"
          element={<FutureTimelinePage />}
        />

        {/* Simulator */}
        <Route
          path="/simulator"
          element={<SimulatorPage />}
        />

        {/* Aurora AI */}
        <Route
          path="/companion"
          element={<CompanionPage />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;