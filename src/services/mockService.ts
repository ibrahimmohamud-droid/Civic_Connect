import { opportunities, projects, reports } from "../data/mockData";

export const mockService = {
  getFeaturedOpportunities: () => opportunities.filter((opportunity) => opportunity.featured),
  getOpportunity: (id: string) => opportunities.find((opportunity) => opportunity.id === id) ?? opportunities[0],
  getProject: (id: string) => projects.find((project) => project.id === id) ?? projects[0],
  getRecentReports: () => reports.slice(0, 3)
};
