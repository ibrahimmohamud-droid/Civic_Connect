import { useState } from "react";
import type React from "react";
import { AppLayout } from "./layouts/AppLayout";
import { About } from "./pages/About";
import { AICivicInsights } from "./pages/AICivicInsights";
import { AuthPage } from "./pages/AuthPages";
import { CommunityStatistics } from "./pages/CommunityStatistics";
import { Dashboard } from "./pages/Dashboard";
import { EconomyCountry } from "./pages/EconomyCountry";
import { LocationOnboarding } from "./components/LocationOnboarding";
import { Notifications } from "./pages/Notifications";
import { Opportunities } from "./pages/Opportunities";
import { OpportunityDetails } from "./pages/OpportunityDetails";
import { PoliticianInsights } from "./pages/PoliticianInsights";
import { ProjectDetails } from "./pages/ProjectDetails";
import { Projects } from "./pages/Projects";
import { Profile } from "./pages/Profile";
import { ReportProblem } from "./pages/ReportProblem";
import { ReportsDashboard } from "./pages/ReportsDashboard";
import { Settings } from "./pages/Settings";
import { PageKey } from "./types";
import { useDarkMode } from "./hooks/useDarkMode";

function App() {
  const [currentPage, setCurrentPage] = useState<PageKey>("dashboard");
  const { isDark, setIsDark } = useDarkMode();

  const pages: Record<PageKey, React.ReactNode> = {
    dashboard: <Dashboard onNavigate={setCurrentPage} />,
    politicians: <PoliticianInsights />,
    opportunities: <Opportunities onNavigate={setCurrentPage} />,
    "opportunity-detail": <OpportunityDetails />,
    projects: <Projects onNavigate={setCurrentPage} />,
    "project-detail": <ProjectDetails />,
    economy: <EconomyCountry />,
    "ai-insights": <AICivicInsights />,
    report: <ReportProblem />,
    reports: <ReportsDashboard />,
    statistics: <CommunityStatistics />,
    notifications: <Notifications />,
    profile: <Profile />,
    settings: <Settings />,
    login: <AuthPage mode="login" onNavigate={setCurrentPage} />,
    register: <AuthPage mode="register" onNavigate={setCurrentPage} />,
    "forgot-password": <AuthPage mode="forgot-password" onNavigate={setCurrentPage} />,
    "verify-email": <AuthPage mode="verify-email" onNavigate={setCurrentPage} />,
    "reset-password": <AuthPage mode="reset-password" onNavigate={setCurrentPage} />,
    about: <About />
  };

  return (
    <AppLayout currentPage={currentPage} onNavigate={setCurrentPage} isDark={isDark} setIsDark={setIsDark}>
      {pages[currentPage]}
      <LocationOnboarding />
    </AppLayout>
  );
}

export default App;
