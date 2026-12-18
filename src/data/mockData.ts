import { CommunityReport, Opportunity, Project } from "../types";

export const opportunities: Opportunity[] = [
  {
    id: "opp-001",
    title: "Google Africa Developer Scholarship",
    provider: "Google Africa & Andela",
    type: "Scholarship",
    deadline: "31 Aug 2026",
    location: "Kenya, remote learning",
    value: "Full tuition support",
    match: 94,
    featured: true,
    description:
      "A practical learning path for young developers building Android, cloud, and product engineering skills with mentor support and peer learning circles.",
    eligibility: ["Kenyan resident", "18 years or older", "Basic programming experience", "Able to commit 10 hours weekly"],
    documents: ["National ID", "Short motivation statement", "Portfolio or GitHub profile"]
  },
  {
    id: "opp-002",
    title: "Youth Enterprise Development Fund",
    provider: "Ministry of Youth Affairs",
    type: "Grant",
    deadline: "15 Jul 2026",
    location: "All counties",
    value: "Up to KSh 500,000",
    match: 88,
    featured: true,
    description:
      "Seed funding and coaching for youth-led ventures working in agriculture, retail, services, creative industries, and light manufacturing.",
    eligibility: ["Youth group registration", "Business plan", "At least 70% youth ownership", "County endorsement letter"],
    documents: ["Group certificate", "Business plan", "Bank details", "County youth officer letter"]
  },
  {
    id: "opp-003",
    title: "Nairobi County Digital Internship",
    provider: "Nairobi City County",
    type: "Internship",
    deadline: "30 Jun 2026",
    location: "Nairobi",
    value: "KSh 25,000 monthly stipend",
    match: 82,
    featured: true,
    description:
      "A twelve-month placement for graduates supporting citizen service digitization, data cleanup, help desk operations, and product research.",
    eligibility: ["Diploma or degree completed", "Graduated within 24 months", "Nairobi resident preferred"],
    documents: ["CV", "Academic certificates", "Recommendation letter"]
  },
  {
    id: "opp-004",
    title: "Rural Health Supply Tender",
    provider: "Kenya Medical Supplies Authority",
    type: "Tender",
    deadline: "12 Sep 2026",
    location: "National",
    value: "KSh 18M framework",
    match: 76,
    description:
      "Framework tender for last-mile delivery of essential health commodities to clinics in hard-to-reach wards.",
    eligibility: ["Valid tax compliance", "Three years logistics experience", "Audited accounts", "Registered supplier profile"],
    documents: ["Tender security", "Company profile", "Tax certificate", "Audited accounts"]
  },
  {
    id: "opp-005",
    title: "Blue Economy Graduate Jobs",
    provider: "Mombasa Port Innovation Hub",
    type: "Job",
    deadline: "08 Aug 2026",
    location: "Mombasa",
    value: "Full-time roles",
    match: 71,
    description:
      "Entry-level analyst and operations roles for graduates interested in logistics, maritime data, and coastal sustainability programs.",
    eligibility: ["Bachelor's degree", "Strong analytical skills", "Willing to relocate to Mombasa"],
    documents: ["CV", "Degree certificate", "Cover letter"]
  }
];

export const projects: Project[] = [
  {
    id: "PRJ-2024-0158",
    title: "Kibera Road Construction",
    county: "Nairobi City County",
    category: "Roads & Infrastructure",
    budget: "KSh 50,000,000",
    contractor: "XYZ Construction Ltd",
    startDate: "15 Jan 2026",
    endDate: "30 Dec 2026",
    progress: 75,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1200&q=80",
    description:
      "Upgrade of feeder roads, drainage channels, pedestrian walkways, and street lighting across priority corridors serving schools and clinics.",
    feedback: { good: 36, neutral: 8, bad: 5 }
  },
  {
    id: "PRJ-2025-0204",
    title: "Lang'ata Community Health Centre",
    county: "Nairobi City County",
    category: "Health",
    budget: "KSh 30,000,000",
    contractor: "AfyaBuild Partners",
    startDate: "02 Mar 2026",
    endDate: "20 Nov 2026",
    progress: 50,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&w=1200&q=80",
    description:
      "Construction of a primary care centre with maternal services, outpatient rooms, pharmacy storage, and digital patient registration.",
    feedback: { good: 22, neutral: 11, bad: 4 }
  },
  {
    id: "PRJ-2026-0087",
    title: "Mwiki Water Kiosk Network",
    county: "Nairobi City County",
    category: "Water & Sanitation",
    budget: "KSh 12,400,000",
    contractor: "AquaLink Services",
    startDate: "10 Apr 2026",
    endDate: "28 Oct 2026",
    progress: 38,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1543193664-105d5f87e1e2?auto=format&fit=crop&w=1200&q=80",
    description:
      "Solar-powered water kiosks, metered supply points, and community maintenance committees for underserved residential clusters.",
    feedback: { good: 17, neutral: 6, bad: 9 }
  },
  {
    id: "PRJ-2026-0111",
    title: "Embakasi Market Solar Lighting",
    county: "Nairobi City County",
    category: "Energy",
    budget: "KSh 8,750,000",
    contractor: "BrightGrid Kenya",
    startDate: "19 May 2026",
    endDate: "30 Sep 2026",
    progress: 64,
    status: "In Progress",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80",
    description:
      "Solar lighting poles and battery backup for evening traders, improved security, and lower operating costs for the public market.",
    feedback: { good: 41, neutral: 7, bad: 3 }
  }
];

export const reports: CommunityReport[] = [
  {
    id: "RPT-1042",
    title: "Broken street light",
    category: "Street Lighting",
    location: "Kikuyu Road, Nairobi",
    date: "12 May 2026",
    status: "In Progress",
    priority: "Medium",
    description: "Two lights near the matatu stage have been off for three weeks, making the walk home unsafe after 8pm.",
    image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "RPT-1043",
    title: "Blocked drainage channel",
    category: "Drainage",
    location: "Jogoo Road, Makadara",
    date: "19 May 2026",
    status: "In Review",
    priority: "High",
    description: "Storm water is overflowing into shop entrances after heavy rain. Residents have requested urgent clearing.",
    image: "https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "RPT-1044",
    title: "Illegal dumping beside school",
    category: "Waste Management",
    location: "Githurai 44",
    date: "23 May 2026",
    status: "Submitted",
    priority: "High",
    description: "Waste has accumulated beside the primary school fence and is attracting smoke from informal burning.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: "RPT-1045",
    title: "Potholes near clinic entrance",
    category: "Road Damage",
    location: "Kayole Spine Road",
    date: "28 May 2026",
    status: "Resolved",
    priority: "Low",
    description: "Potholes were repaired after a county maintenance team inspected the access lane.",
    image: "https://images.unsplash.com/photo-1530267981375-f0de937f5f13?auto=format&fit=crop&w=900&q=80"
  }
];

export const monthlyEngagement = [
  { month: "Jan", opportunities: 28, reports: 18, projects: 12 },
  { month: "Feb", opportunities: 36, reports: 24, projects: 13 },
  { month: "Mar", opportunities: 42, reports: 31, projects: 16 },
  { month: "Apr", opportunities: 48, reports: 28, projects: 18 },
  { month: "May", opportunities: 55, reports: 40, projects: 21 },
  { month: "Jun", opportunities: 63, reports: 37, projects: 24 }
];

export const categoryBreakdown = [
  { name: "Scholarships", value: 32 },
  { name: "Jobs", value: 24 },
  { name: "Grants", value: 18 },
  { name: "Tenders", value: 15 },
  { name: "Internships", value: 11 }
];
