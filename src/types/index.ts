import { LucideIcon } from "lucide-react";

export type PageKey =
  | "dashboard"
  | "politicians"
  | "opportunities"
  | "opportunity-detail"
  | "projects"
  | "project-detail"
  | "economy"
  | "ai-insights"
  | "report"
  | "reports"
  | "statistics"
  | "notifications"
  | "profile"
  | "settings"
  | "login"
  | "register"
  | "forgot-password"
  | "verify-email"
  | "reset-password"
  | "about";

export type OpportunityType = "Scholarship" | "Job" | "Grant" | "Internship" | "Tender";

export interface Opportunity {
  id: string;
  title: string;
  provider: string;
  type: OpportunityType;
  deadline: string;
  location: string;
  value: string;
  match: number;
  description: string;
  eligibility: string[];
  documents: string[];
  featured?: boolean;
}

export interface Project {
  id: string;
  title: string;
  county: string;
  category: string;
  budget: string;
  contractor: string;
  startDate: string;
  endDate: string;
  progress: number;
  status: "Planning" | "In Progress" | "Paused" | "Completed";
  image: string;
  description: string;
  feedback: {
    good: number;
    neutral: number;
    bad: number;
  };
}

export interface CommunityReport {
  id: string;
  title: string;
  category: string;
  location: string;
  date: string;
  status: "Submitted" | "In Review" | "In Progress" | "Resolved";
  priority: "Low" | "Medium" | "High";
  description: string;
  image: string;
}

export interface NavItem {
  key: PageKey;
  label: string;
  icon: LucideIcon;
}
